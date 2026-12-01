"use client";

/**
 * Patient safety tab. Not a list of promises but things to look at and touch:
 *  - an animated shield with three highlights
 *  - "The journey of an instrument": a line that fills and a glowing spark that travels down it as you scroll,
 *    lighting up each of the six steps from the chair to the autoclave and back to you
 *  - "Tell us about your health": tap a condition to see how care is planned around it
 *  - a side-by-side look at X-ray dose, film against digital
 *  - things the patient can check for themselves, and a way to ask a question
 */

import { useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { MessageCircleQuestion } from "lucide-react";
import type { Facilities } from "@/lib/types";
import { Aurora } from "@/components/fx/aurora";
import { Button } from "@/components/ui/button";
import { DentalIcon } from "@/components/ui/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { cn, waHref } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function PatientSafety({ data, active, whatsapp }: { data: Facilities; active: boolean; whatsapp?: string | null }) {
  return (
    <div className="space-y-20 sm:space-y-28">
      <Hero data={data} />
      <Journey data={data} active={active} />
      <Health data={data} />
      <Radiation data={data} />
      <Promises data={data} />
      <Ask data={data} whatsapp={whatsapp} />
    </div>
  );
}

function Hero({ data }: { data: Facilities }) {
  return (
    <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand-950 p-6 text-white sm:p-10 lg:p-14">
      <Aurora intensity="soft" className="-z-10" />
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow mb-4 text-gold-300">
            <span className="h-px w-8 bg-gold-300/60" />
            Patient safety
          </p>
          <h2 className="font-display text-[2.2rem] font-medium leading-[1.06] sm:text-5xl">{data.safetyHeading}</h2>
          {data.safetyIntro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{data.safetyIntro}</p>}
          <Stagger className="mt-9 grid gap-3 sm:grid-cols-3">
            {(data.safetyBadges ?? []).map((b, i) => (
              <StaggerItem key={b._key ?? i} className="glass rounded-2xl p-4">
                <span className="grid size-10 place-items-center rounded-xl bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30">
                  <DentalIcon name={b.icon} className="size-5" />
                </span>
                <p className="mt-3 text-[0.9375rem] font-semibold leading-snug">{b.title}</p>
                {b.text && <p className="mt-1 text-sm leading-snug text-white/60">{b.text}</p>}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Shield />
      </div>
    </div>
  );
}

/** A shield whose outline and tick draw themselves, with slow rings spreading out behind it. */
function Shield() {
  return (
    <div className="relative mx-auto grid aspect-square w-full max-w-[300px] place-items-center">
      {[0, 1, 2].map((i) => (
        <span key={i} aria-hidden className="absolute inset-[12%] rounded-full border border-gold-300/40 animate-[art-ping_3.6s_ease-out_infinite]" style={{ animationDelay: `${i * 1.2}s` }} />
      ))}
      <span aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.28),transparent_68%)] blur-xl" />
      <svg viewBox="0 0 120 140" aria-hidden className="relative w-[58%] overflow-visible drop-shadow-[0_0_30px_rgb(207_166_83/0.45)]">
        <motion.path
          d="M60 8 L108 26 V66 C108 98 88 120 60 132 C32 120 12 98 12 66 V26 Z"
          fill="rgb(255 255 255 / 0.05)"
          stroke="#ddbe78"
          strokeWidth={3}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
        />
        <motion.path d="M38 72 l16 16 l30 -36" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease, delay: 1.1 }} />
      </svg>
    </div>
  );
}

function SectionTitle({ eyebrow, heading, intro }: { eyebrow: string; heading?: string | null; intro?: string | null }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <p className="eyebrow mb-4">
        <span className="h-px w-8 bg-gold-400" />
        {eyebrow}
        <span className="h-px w-8 bg-gold-400" />
      </p>
      {heading && <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{heading}</h2>}
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </Reveal>
  );
}

/* ---------- The journey of an instrument ---------- */

function Journey({ data, active }: { data: Facilities; active: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const steps = data.journey ?? [];
  if (!steps.length) return null;
  return (
    <section>
      <SectionTitle eyebrow="Behind the scenes" heading={data.journeyHeading} intro={data.journeyIntro} />
      <ol ref={ref} className="relative mx-auto max-w-4xl space-y-8 sm:space-y-12">
        {/* Remounted when the tab opens, so the scroll measurement starts from the real position. */}
        <JourneyLine key={String(active)} target={ref} />
        {steps.map((s, i) => {
          const left = i % 2 === 0;
          return (
            <li key={s._key ?? i} className="relative grid grid-cols-[3rem_1fr] items-center gap-4 md:grid-cols-[1fr_3rem_1fr] md:gap-8">
              <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
                transition={{ type: "spring", bounce: 0.4, duration: 0.7 }}
                className="relative z-10 col-start-1 row-start-1 grid size-12 place-items-center rounded-full bg-brand-950 text-gold-200 shadow-lift ring-2 ring-gold-300/60 md:col-start-2"
              >
                <DentalIcon name={s.icon ?? "shield"} className="size-5" />
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-gold-300 text-[0.65rem] font-bold text-brand-950">{i + 1}</span>
              </motion.span>
              <motion.div
                initial={{ opacity: 0, x: left ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
                transition={{ duration: 0.7, ease }}
                className={cn("col-start-2 row-start-1 rounded-[1.5rem] border border-line bg-white p-5 shadow-soft sm:p-6", left ? "md:col-start-1 md:text-right" : "md:col-start-3")}
              >
                <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{s.title}</h3>
                {s.text && <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function JourneyLine({ target }: { target: RefObject<HTMLOListElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ["start 70%", "end 55%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <>
      <div aria-hidden className="absolute bottom-0 left-6 top-0 w-px -translate-x-1/2 bg-line md:left-1/2" />
      <motion.div aria-hidden style={{ height: h }} className="absolute left-6 top-0 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-gold-300 via-gold-400 to-mint-400 shadow-[0_0_14px_rgb(207_166_83/0.7)] md:left-1/2" />
      <motion.span aria-hidden style={{ top: h }} className="absolute left-6 z-20 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgb(221_190_120/0.5),0_0_22px_8px_rgb(221_190_120/0.55)] md:left-1/2" />
    </>
  );
}

/* ---------- Tell us about your health ---------- */

function Health({ data }: { data: Facilities }) {
  const items = data.conditions ?? [];
  const [sel, setSel] = useState(0);
  if (!items.length) return null;
  const cur = items[sel] ?? items[0];
  return (
    <section className="rounded-[2.25rem] bg-gradient-to-b from-gold-50/80 to-white p-6 ring-1 ring-gold-100 sm:p-10 lg:p-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <p className="eyebrow mb-4">
            <span className="h-px w-8 bg-gold-400" />
            Special care
          </p>
          <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{data.careHeading}</h2>
          {data.careIntro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{data.careIntro}</p>}
          <div role="tablist" aria-label="Health conditions" className="mt-8 flex flex-wrap gap-2">
            {items.map((c, i) => (
              <button
                key={c._key ?? i}
                type="button"
                role="tab"
                aria-selected={i === sel}
                onClick={() => setSel(i)}
                className={cn("relative inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors", i === sel ? "border-transparent text-white" : "border-line bg-white text-ink-soft hover:border-gold-300 hover:text-ink")}
              >
                {i === sel && <motion.span layoutId="condition-pill" transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} className="absolute inset-0 rounded-full bg-brand-950 ring-1 ring-gold-300/40" />}
                <DentalIcon name={c.icon} className={cn("relative size-4", i === sel ? "text-gold-300" : "text-gold-600")} />
                <span className="relative">{c.title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[18rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={sel}
              role="tabpanel"
              initial={{ opacity: 0, y: 16, rotate: -0.6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease }}
              className="relative h-full overflow-hidden rounded-[1.75rem] bg-brand-950 p-7 text-white shadow-lift sm:p-9"
            >
              <span aria-hidden className="absolute -right-8 -top-8 size-40 rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.35),transparent_70%)]" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30">
                <DentalIcon name={cur.icon} className="size-7" />
              </span>
              <h3 className="font-display relative mt-6 text-3xl font-medium">{cur.title}</h3>
              <p className="relative mt-4 text-lg leading-relaxed text-white/80">{cur.text}</p>
              <p className="relative mt-6 border-t border-white/10 pt-4 text-sm text-white/55">We note your medical history in your record at the first visit, and update it whenever your health or medicines change.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------- X-ray dose ---------- */

function Radiation({ data }: { data: Facilities }) {
  return (
    <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <p className="eyebrow mb-4">
          <span className="h-px w-8 bg-gold-400" />
          X-ray safety
        </p>
        <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{data.radiationHeading}</h2>
        {data.radiationText && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{data.radiationText}</p>}
        <ul className="mt-7 space-y-3">
          {(data.radiationPoints ?? []).map((p) => (
            <li key={p} className="flex gap-3 text-[1.0625rem] leading-snug text-ink">
              <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-700">
                <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.5 5 9l4.5-5.5" />
                </svg>
              </span>
              {p}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="rounded-[2rem] bg-brand-950 p-7 text-white shadow-lift sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Radiation for one X-ray</p>
        <div className="mt-6 space-y-6">
          <Bar label="Old film X-ray" width="100%" tone="muted" />
          <Bar label="Digital sensor" width="24%" tone="gold" />
        </div>
        <p className="mt-6 text-xs text-white/45">Illustration of the idea. Exact doses depend on the machine and the type of X-ray.</p>
      </Reveal>
    </section>
  );
}

function Bar({ label, width, tone }: { label: string; width: string; tone: "muted" | "gold" }) {
  return (
    <div>
      <p className="mb-2 flex items-center justify-between text-sm font-medium">
        <span>{label}</span>
      </p>
      <div className="h-4 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.3, ease, delay: tone === "gold" ? 0.5 : 0 }}
          className={cn("h-full rounded-full", tone === "gold" ? "bg-gradient-to-r from-gold-200 to-gold-400 shadow-[0_0_16px_rgb(221_190_120/0.7)]" : "bg-white/35")}
        />
      </div>
    </div>
  );
}

/* ---------- Things you can see ---------- */

function Promises({ data }: { data: Facilities }) {
  const items = data.promises ?? [];
  if (!items.length) return null;
  return (
    <section>
      <SectionTitle eyebrow="See it yourself" heading={data.promisesHeading} intro={data.promisesIntro} />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <StaggerItem key={p._key ?? i} className={cn(i === items.length - 1 && items.length % 3 === 2 && "lg:col-span-1")}>
            <div className="group h-full rounded-[1.75rem] border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-lift">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-800 transition-colors duration-300 group-hover:bg-brand-950 group-hover:text-gold-200">
                <DentalIcon name={p.icon} className="size-6" />
              </span>
              <h3 className="font-display mt-5 text-xl font-medium text-ink">{p.title}</h3>
              {p.text && <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

function Ask({ data, whatsapp }: { data: Facilities; whatsapp?: string | null }) {
  const link = waHref(whatsapp, "Hello, I have a question about safety and sterilisation at the clinic.");
  return (
    <Reveal className="relative isolate overflow-hidden rounded-[2.25rem] bg-brand-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
      <Aurora intensity="soft" className="-z-10" />
      <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30">
        <MessageCircleQuestion className="size-7" />
      </span>
      <h2 className="font-display mx-auto max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">{data.ctaHeading}</h2>
      {data.ctaText && <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">{data.ctaText}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {link && (
          <Button href={link} variant="whatsapp" size="lg">
            Ask on WhatsApp
          </Button>
        )}
        <Button href="/book" variant="gold" size="lg">
          Book a visit
        </Button>
      </div>
    </Reveal>
  );
}
