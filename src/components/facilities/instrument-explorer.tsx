"use client";

/**
 * Instruments tab. A list of the clinic's facilities on the left (a swipeable strip on phones) and, on the
 * right, a stage for the selected one: a photo or short clip when there is one, otherwise a drawing, then
 * what it is, how it works and what it means for the patient.
 */

import { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import type { Instrument } from "@/lib/types";
import { SanityImage } from "@/components/ui/sanity-image";
import { AutoVideo } from "@/components/fx/auto-video";
import { InstrumentArt } from "./instrument-art";
import { hasImg, imgUrl } from "@/lib/image";
import { cn } from "@/lib/utils";

export function InstrumentExplorer({ instruments, selected, onSelect, onOpenSafety }: { instruments: Instrument[]; selected: string; onSelect: (slug: string) => void; onOpenSafety: () => void }) {
  const current = instruments.find((i) => i.slug === selected) ?? instruments[0];
  const listRef = useRef<HTMLUListElement>(null);
  if (!current) return null;
  const index = instruments.indexOf(current);

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr] lg:gap-8">
      <ul ref={listRef} role="tablist" aria-label="Instruments and facilities" aria-orientation="vertical" className="no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {instruments.map((it, i) => {
          const active = it.slug === current.slug;
          return (
            <li key={it.slug} className="shrink-0 snap-start lg:shrink">
              <button
                type="button"
                role="tab"
                id={`instrument-tab-${it.slug}`}
                aria-selected={active}
                aria-controls="instrument-stage"
                onClick={() => onSelect(it.slug)}
                className={cn(
                  "group relative flex min-h-12 w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left text-[0.9375rem] font-semibold transition-colors",
                  active ? "border-transparent text-white" : "border-line bg-white text-ink-soft hover:border-gold-300 hover:text-ink",
                )}
              >
                {active && <motion.span layoutId="instrument-pill" transition={{ type: "spring", bounce: 0.18, duration: 0.5 }} className="absolute inset-0 -z-0 rounded-2xl bg-brand-950 shadow-lift ring-1 ring-gold-300/40" />}
                <span className={cn("font-display relative text-lg", active ? "text-gold-300" : "text-gold-600")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="relative whitespace-nowrap lg:whitespace-normal">{it.title}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={current.slug}
          id="instrument-stage"
          role="tabpanel"
          aria-labelledby={`instrument-tab-${current.slug}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-lift"
        >
          <div className="relative isolate aspect-[16/10] overflow-hidden bg-brand-950 text-white sm:aspect-[2/1]">
            {current.video?.url ? (
              <AutoVideo src={current.video.url} poster={imgUrl(current.video.poster ?? current.photo, 900)} label={current.title} />
            ) : hasImg(current.photo) ? (
              <SanityImage image={current.photo} sizes="(min-width: 1024px) 760px, 100vw" className={cn(current.art === "xray" && "!object-contain bg-black p-2")} />
            ) : (
              <>
                <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
                <div aria-hidden className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(61_186_176/0.22),rgb(47_99_173/0.1)_50%,transparent_70%)] blur-xl" />
                <InstrumentArt name={current.art} className="absolute left-1/2 top-1/2 w-[62%] max-w-[420px] -translate-x-1/2 -translate-y-1/2 text-white/85 drop-shadow-[0_0_24px_rgb(0_0_0/0.4)]" />
              </>
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/10" />
            {current.tag && <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-gold-200 sm:left-6 sm:top-6">{current.tag}</span>}
            <span className="absolute right-4 top-4 font-display text-4xl text-white/25 sm:right-6 sm:top-5 sm:text-5xl">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-display absolute inset-x-5 bottom-4 text-2xl font-medium leading-tight sm:inset-x-8 sm:bottom-6 sm:text-4xl">{current.title}</h3>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            <p className="font-display text-xl leading-snug text-ink sm:text-2xl">{current.summary}</p>
            {current.detail && (
              <div>
                <p className="eyebrow mb-2">How it works</p>
                <p className="leading-relaxed text-ink-soft">{current.detail}</p>
              </div>
            )}
            {current.benefit && (
              <div className="flex gap-4 rounded-2xl bg-gold-50 p-5 ring-1 ring-gold-200">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-950 text-gold-200">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">What it means for you</p>
                  <p className="mt-1 leading-relaxed text-ink">{current.benefit}</p>
                </div>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-3">
              {current.linkToSafety && (
                <button type="button" onClick={onOpenSafety} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-800">
                  <ShieldCheck className="size-4 text-gold-300" />
                  See the journey of an instrument
                </button>
              )}
              <Link href="/book" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-ink transition-colors hover:border-gold-300">
                Book a visit
                <ArrowRight className="size-4 text-gold-600 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  );
}
