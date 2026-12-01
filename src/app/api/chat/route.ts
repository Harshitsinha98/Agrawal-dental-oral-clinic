import { type NextRequest, NextResponse } from "next/server";
import { getChatbot } from "@/lib/content";
import { buildSystemPrompt } from "@/lib/chat-knowledge";

export const runtime = "nodejs";
export const maxDuration = 30;

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
// Groq counts tokens per model, so each fallback adds its own free allowance.
const MODELS = [process.env.GROQ_MODEL || "openai/gpt-oss-120b", process.env.GROQ_FALLBACK_MODEL || "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

const MAX_TURNS = 6;
const MAX_CHARS = 600;

// Best-effort limits kept in memory. They protect the free quota, not secrets.
const perIp = new Map<string, number[]>();
const day = { key: "", count: 0 };
const PER_MINUTE = 8;
const PER_DAY = Number(process.env.CHAT_DAILY_LIMIT) || 700;

function allowed(ip: string): "ok" | "ip" | "day" {
  const today = new Date().toISOString().slice(0, 10);
  if (day.key !== today) Object.assign(day, { key: today, count: 0 });
  if (day.count >= PER_DAY) return "day";
  const now = Date.now();
  const recent = (perIp.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= PER_MINUTE) return "ip";
  recent.push(now);
  perIp.set(ip, recent);
  if (perIp.size > 5000) perIp.clear();
  day.count++;
  return "ok";
}

type Msg = { role: "user" | "assistant"; content: string };

function parse(body: unknown): Msg[] | null {
  const list = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(list) || list.length === 0) return null;
  const msgs: Msg[] = [];
  for (const m of list.slice(-MAX_TURNS)) {
    const role = (m as Msg)?.role;
    const content = (m as Msg)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    msgs.push({ role, content: content.slice(0, MAX_CHARS) });
  }
  const last = msgs[msgs.length - 1];
  return last.role === "user" && last.content.trim() ? msgs : null;
}

const fail = (message: string, status: number) => NextResponse.json({ error: message }, { status });

export async function POST(req: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return fail("not_configured", 503);

  const bot = await getChatbot();
  if (bot.enabled === false) return fail("disabled", 403);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const gate = allowed(ip);
  if (gate !== "ok") return fail(gate === "ip" ? "slow_down" : "busy", 429);

  let messages: Msg[] | null;
  try {
    messages = parse(await req.json());
  } catch {
    messages = null;
  }
  if (!messages) return fail("bad_request", 400);

  const system = await buildSystemPrompt(messages.filter((m) => m.role === "user").map((m) => m.content));

  let lastStatus = 0;
  let retryAfter = 0;
  for (const model of MODELS) {
    let res: Response;
    try {
      res = await fetch(GROQ_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          stream: true,
          temperature: 0.4,
          max_completion_tokens: 700,
          reasoning_effort: "low",
          include_reasoning: false,
          messages: [{ role: "system", content: system }, ...messages],
        }),
        signal: AbortSignal.timeout(25_000),
      });
    } catch (error) {
      console.error("[chat] fetch failed", model, error);
      continue;
    }
    if (!res.ok || !res.body) {
      lastStatus = res.status;
      const detail = await res.text().catch(() => "");
      console.error("[chat] groq", model, res.status, detail.slice(0, 300));
      const wait = /try again in ([\d.]+)s/.exec(detail);
      if (wait) retryAfter = Math.max(retryAfter, Math.ceil(Number(wait[1])));
      continue; // try the smaller model, which has its own free limits
    }

    // Turn Groq's event stream into plain text for the browser.
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";
    const stream = new ReadableStream({
      async pull(controller) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) return controller.close();
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          let sent = false;
          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const text = JSON.parse(data).choices?.[0]?.delta?.content;
              if (text) {
                controller.enqueue(encoder.encode(text));
                sent = true;
              }
            } catch {
              /* ignore partial lines */
            }
          }
          if (sent) return;
        }
      },
      cancel: () => reader.cancel(),
    });
    return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  }
  if (lastStatus === 429 || lastStatus === 413) return NextResponse.json({ error: "rate_limited", retryAfter: retryAfter || 30 }, { status: 429 });
  return NextResponse.json({ error: "unavailable", upstream: lastStatus }, { status: 502 });
}
