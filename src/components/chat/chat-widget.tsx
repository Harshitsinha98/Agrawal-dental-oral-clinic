"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { telHref, waHref } from "@/lib/utils";
import type { Chatbot } from "@/lib/types";

type Msg = { role: "user" | "assistant"; content: string };

const ERRORS: Record<string, string> = {
  slow_down: "You are sending messages very fast. Please wait a few seconds and try again.",
  rate_limited: "Many people are asking questions right now. Please wait about half a minute and send your message again.",
  busy: "The assistant has answered many questions today. Please call or WhatsApp the clinic, and we will help you directly.",
};
const GENERIC = "Sorry, I could not answer just now. Please try again in a moment, or call or WhatsApp the clinic.";

/** Plain text only: remove any stray markdown symbols the model may add. */
const tidy = (s: string) => s.replace(/\*\*/g, "").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[*•]\s+/gm, "- ");

export function ChatWidget({ bot, phone, whatsapp }: { bot: Chatbot; phone?: string | null; whatsapp?: string | null }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => abort.current?.abort(), []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      const history: Msg[] = [...messages, { role: "user", content: text }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setInput("");
      setBusy(true);
      const controller = new AbortController();
      abort.current = controller;
      const setLast = (content: string) => setMessages((m) => [...m.slice(0, -1), { role: "assistant", content }]);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const code = await res.json().then((j) => j?.error as string).catch(() => "");
          setLast(ERRORS[code] ?? GENERIC);
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setLast(acc);
        }
        if (!acc.trim()) setLast(GENERIC);
      } catch (error) {
        if ((error as Error).name !== "AbortError") setLast(GENERIC);
      } finally {
        setBusy(false);
      }
    },
    [busy, messages],
  );

  const all: Msg[] = [{ role: "assistant", content: bot.welcome ?? "" }, ...messages];

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label={bot.name ?? "Chat"}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed inset-x-3 bottom-3 top-3 z-[55] flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-pearl shadow-lift sm:inset-x-auto sm:right-5 sm:top-auto sm:h-[640px] sm:max-h-[calc(100dvh-2.5rem)] sm:w-[410px]"
          >
            <header className="relative flex items-center gap-3 bg-brand-950 px-5 py-4 text-white">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold-300/15 text-gold-300">
                <Sparkles className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg leading-tight">{bot.name}</p>
                {bot.subtitle && <p className="truncate text-xs text-white/65">{bot.subtitle}</p>}
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
                <X className="size-4" />
              </button>
            </header>

            <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {all.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <p
                    className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[0.95rem] leading-relaxed ${
                      m.role === "user" ? "rounded-br-md bg-brand-950 text-white" : "rounded-bl-md border border-ink/10 bg-white text-ink"
                    }`}
                  >
                    {m.content ? tidy(m.content) : <TypingDots />}
                  </p>
                </div>
              ))}
              {messages.length === 0 && bot.suggestions && bot.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {bot.suggestions.map((s) => (
                    <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-gold-500/40 bg-white px-3.5 py-1.5 text-left text-sm font-medium text-brand-900 transition hover:border-gold-500 hover:bg-gold-300/20">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 border-t border-ink/10 bg-white/60 px-4 py-2 text-xs font-semibold text-ink">
              {phone && (
                <a href={telHref(phone)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-ink/10 hover:ring-gold-500">
                  <Phone className="size-3.5 text-gold-600" /> Call
                </a>
              )}
              {whatsapp && (
                <a href={waHref(whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 ring-1 ring-ink/10 hover:ring-gold-500">
                  <WhatsAppIcon className="size-3.5 text-whatsapp-dark" /> WhatsApp
                </a>
              )}
              <Link href="/book" onClick={() => setOpen(false)} className="inline-flex items-center gap-1.5 rounded-full bg-brand-950 px-3 py-1.5 text-white">
                <CalendarDays className="size-3.5 text-gold-300" /> Book a visit
              </Link>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-end gap-2 border-t border-ink/10 bg-white px-3 pb-2 pt-3"
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                maxLength={800}
                placeholder={bot.placeholder ?? ""}
                aria-label="Your question"
                className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-ink/15 bg-pearl px-4 py-2.5 text-[16px] outline-none focus:border-gold-500"
              />
              <button type="submit" disabled={busy || !input.trim()} aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-950 text-gold-300 transition disabled:opacity-40">
                <Send className="size-4" />
              </button>
            </form>
            {bot.disclaimer && <p className="bg-white px-4 pb-3 text-center text-[0.7rem] leading-snug text-ink/55">{bot.disclaimer}</p>}
          </motion.section>
        )}
      </AnimatePresence>

      {!open && (
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          aria-label={`Open chat: ${bot.name}`}
          className="fixed bottom-[5.75rem] right-4 z-[45] flex items-center gap-2 rounded-full bg-brand-950 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-lift ring-1 ring-gold-300/40 md:bottom-6 md:right-6"
        >
          <span className="relative grid size-6 place-items-center text-gold-300">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold-300/30" />
            <MessageCircle className="relative size-5" />
          </span>
          Ask us
        </motion.button>
      )}
    </>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex gap-1 py-1" aria-label="Typing">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="size-1.5 rounded-full bg-ink/40" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }} />
      ))}
    </span>
  );
}
