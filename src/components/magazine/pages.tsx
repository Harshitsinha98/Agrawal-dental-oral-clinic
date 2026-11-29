"use client";

/**
 * The pages of the magazine. Every size is in `cqw` (1% of the page's width), so a page looks
 * the same on a phone and on a large screen: the whole page just scales.
 */

import Link from "next/link";
import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { MagazineCase, MagazinePage } from "@/lib/types";
import { SanityImage } from "@/components/ui/sanity-image";
import { Logo } from "@/components/layout/logo";
import type { Img } from "@/lib/types";
import { cn } from "@/lib/utils";

export type Side = "left" | "right";

/** On phones the book shows one page at a time, so every page shades towards the left (the spine). */
export const SideContext = createContext<Side | null>(null);

/** One printed page: cream paper, a soft shadow towards the spine, and the page number. */
export function PageShell({ side: realSide, pageNo, label, children, running = true }: { side: Side; pageNo?: number | null; label: string; children: ReactNode; running?: boolean }) {
  const side = useContext(SideContext) ?? realSide;
  return (
    <div className="paper relative size-full overflow-hidden text-ink" style={{ containerType: "inline-size" }}>
      {running && <p className={cn("absolute top-[4.2cqw] text-[1.9cqw] font-semibold uppercase tracking-[0.32em] text-ink-mute", side === "left" ? "left-[8cqw]" : "right-[8cqw]")}>{label}</p>}
      {children}
      {pageNo ? <p className={cn("font-display absolute bottom-[4cqw] text-[2.8cqw] text-ink-mute", side === "left" ? "left-[8cqw]" : "right-[8cqw]")}>{pageNo}</p> : null}
      <div aria-hidden className={cn("pointer-events-none absolute inset-y-0 w-[14%]", side === "left" ? "right-0 bg-gradient-to-l from-black/[0.22] via-black/[0.06] to-transparent" : "left-0 bg-gradient-to-r from-black/[0.22] via-black/[0.06] to-transparent")} />
    </div>
  );
}

/** Navy leather with a gold frame, used for the front and back cover. */
function Leather({ side: realSide, children }: { side: Side; children: ReactNode }) {
  const side = useContext(SideContext) ?? realSide;
  return (
    <div className="leather relative size-full overflow-hidden text-white" style={{ containerType: "inline-size" }}>
      <div aria-hidden className="absolute inset-[3.6cqw] rounded-[1cqw] border-[0.35cqw] border-gold-300/75" />
      <div aria-hidden className="absolute inset-[5.2cqw] rounded-[0.6cqw] border-[0.15cqw] border-gold-300/35" />
      {children}
      <div aria-hidden className={cn("pointer-events-none absolute inset-y-0 w-[10%]", side === "right" ? "left-0 bg-gradient-to-r from-black/35 to-transparent" : "right-0 bg-gradient-to-l from-black/35 to-transparent")} />
    </div>
  );
}

const hand = "font-[family-name:var(--font-hand)]";

/**
 * Largest handwriting size (in cqw) at which the entry, with its heading line, still fits in `budget` cqw of
 * height. Caveat letters are about 0.41em wide, and a line is 1.34 times the size tall.
 */
function fit(text: string, budget: number) {
  const paras = text.split(/\n\s*\n/).filter(Boolean);
  for (const size of [5.2, 4.8, 4.4, 4.0, 3.7, 3.4, 3.1]) {
    const perLine = 74 / (size * 0.41);
    const lines = paras.reduce((sum, p) => sum + Math.ceil(p.length / perLine), 0) + 1.3;
    if (lines * size * 1.34 + 3 <= budget) return size;
  }
  return 3.1;
}

export function CoverPage({ mag, logoLight, clinicName }: { mag: MagazinePage; logoLight?: Img; clinicName: string }) {
  return (
    <Leather side="right">
      <div className="absolute inset-0 flex flex-col items-center px-[10cqw] pb-[9cqw] pt-[10cqw] text-center">
        {mag.issue && <p className="text-[2.2cqw] font-semibold uppercase tracking-[0.36em] text-gold-200">{mag.issue}</p>}
        <h2 className="font-display text-gold mt-[3cqw] text-[19cqw] font-medium leading-none">{mag.title}</h2>
        {mag.subtitle && <p className="font-display mt-[2.4cqw] text-[5cqw] italic text-white/85">{mag.subtitle}</p>}
        <div className="relative mt-[6cqw] aspect-[5/4] w-[64cqw] overflow-hidden rounded-t-[32cqw] rounded-b-[2cqw] ring-[0.5cqw] ring-gold-300/70">
          <SanityImage image={mag.coverImage} sizes="(min-width: 1024px) 400px, 70vw" priority placeholderIcon="smile" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/55 to-transparent" />
        </div>
        <div className="mt-auto flex flex-col items-center">
          {mag.coverLine && <p className="max-w-[70cqw] text-[3.1cqw] leading-snug text-white/80">{mag.coverLine}</p>}
          <div className="mt-[3.5cqw] w-[26cqw]">
            <Logo logoLight={logoLight} invert name={clinicName} className="h-auto w-full" />
          </div>
        </div>
      </div>
    </Leather>
  );
}

export function ContentsPage({ mag, cases, startSides, onJump, pageNo }: { mag: MagazinePage; cases: MagazineCase[]; startSides: number[]; onJump: (side: number) => void; pageNo: number }) {
  return (
    <PageShell side="left" pageNo={pageNo} label={`${mag.title} · ${mag.subtitle ?? ""}`}>
      <div className="absolute inset-x-[8cqw] top-[14cqw]">
        <p className="text-[2.2cqw] font-semibold uppercase tracking-[0.3em] text-gold-700">Contents</p>
        <h2 className="font-display mt-[1.6cqw] text-[8.2cqw] font-medium leading-[1.02] text-ink">{mag.contentsHeading ?? "Inside this issue"}</h2>
        <ol className="mt-[6cqw] space-y-[3.6cqw]">
          {cases.map((c, i) => (
            <li key={c._id ?? c.title}>
              <button type="button" onClick={() => onJump(startSides[i])} className="group flex w-full items-baseline gap-[3cqw] text-left">
                <span className="font-display w-[8cqw] shrink-0 text-[4.6cqw] text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[3.9cqw] leading-tight text-ink transition-colors group-hover:text-gold-700">{c.title}</span>
                  <span className="mt-[0.6cqw] block truncate text-[2.5cqw] text-ink-mute">{[c.patient, c.treatmentLabel].filter(Boolean).join(" · ")}</span>
                </span>
                <span className="font-display shrink-0 text-[3.8cqw] text-ink">{startSides[i] + 1}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </PageShell>
  );
}

export function EditorPage({ mag, pageNo, clinicName }: { mag: MagazinePage; pageNo: number; clinicName: string }) {
  const paras = (mag.editorNote ?? "").split(/\n\s*\n/).filter(Boolean);
  return (
    <PageShell side="right" pageNo={pageNo} label={`${mag.title} · ${mag.issue ?? ""}`}>
      <div className="absolute inset-x-[8cqw] top-[14cqw]">
        <p className="text-[2.2cqw] font-semibold uppercase tracking-[0.3em] text-gold-700">Editor&apos;s note</p>
        <h2 className="font-display mt-[1.6cqw] text-[8.2cqw] font-medium leading-[1.02] text-ink">{mag.editorHeading ?? "From the editors' desk"}</h2>
        <div className="mt-[6cqw] space-y-[3.4cqw]">
          {paras.map((p, i) => (
            <p key={i} className={cn("font-display text-[3.35cqw] leading-[1.62] text-ink-soft", i === 0 && "text-[3.9cqw] italic text-ink first-letter:float-left first-letter:mr-[1.4cqw] first-letter:text-[13cqw] first-letter:font-medium first-letter:leading-[0.82] first-letter:text-gold-600 first-letter:not-italic")}>
              {p}
            </p>
          ))}
        </div>
        {mag.editorSignature && <p className={cn(hand, "mt-[7cqw] text-[6cqw] leading-tight text-brand-800")}>{mag.editorSignature}</p>}
        <p className="mt-[1.6cqw] text-[2.2cqw] uppercase tracking-[0.24em] text-ink-mute">{clinicName}</p>
      </div>
      <p className={cn(hand, "absolute bottom-[12cqw] right-[8cqw] flex items-center gap-[1.6cqw] text-[6cqw] text-gold-700")}>
        Turn the page <ArrowRight className="size-[5cqw]" />
      </p>
    </PageShell>
  );
}

/** Left page of a story: title, who, what, and the diary entry written before treatment. */
export function DiaryBeforePage({ c, index, mag, pageNo }: { c: MagazineCase; index: number; mag: MagazinePage; pageNo: number }) {
  const entry = c.beforeEntry ?? "";
  const size = fit(entry, 64);
  const meta = [c.patient, c.patientMeta].filter(Boolean).join(" · ");
  return (
    <PageShell side="left" pageNo={pageNo} label={`${mag.title} · Story ${String(index + 1).padStart(2, "0")}`}>
      <div className="absolute inset-x-[8cqw] top-[12cqw]">
        <p className="text-[2.2cqw] font-semibold uppercase tracking-[0.3em] text-gold-700">Story {String(index + 1).padStart(2, "0")}</p>
        <h2 className="font-display mt-[1.6cqw] text-[8cqw] font-medium leading-[1.04] text-ink">{c.title}</h2>
        <p className="mt-[3cqw] text-[2.9cqw] font-medium text-ink-soft">{meta}</p>
        {c.treatmentLabel && <p className="mt-[1.8cqw] inline-block rounded-full border-[0.2cqw] border-gold-400/70 bg-gold-50 px-[2.6cqw] py-[0.8cqw] text-[2.5cqw] font-semibold text-gold-700">{c.treatmentLabel}</p>}
      </div>
      <Notebook label={c.beforeLabel} text={entry} size={size} className="absolute inset-x-[5cqw] bottom-[10cqw] top-[54cqw]" />
    </PageShell>
  );
}

/** Lined notebook paper with a handwritten entry. */
function Notebook({ label, text, size, className }: { label?: string | null; text: string; size: number; className?: string }) {
  const lh = size * 1.34;
  const paras = text.split(/\n\s*\n/).filter(Boolean);
  return (
    <div
      className={cn("relative overflow-hidden rounded-[1cqw] border-[0.2cqw] border-[#e7dcc3] bg-white/55 px-[5cqw] pt-[1cqw] shadow-[0_0.6cqw_1.6cqw_-0.8cqw_rgb(60_40_10/0.25)]", className)}
      style={
        {
          "--lh": `${lh}cqw`,
          backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent calc(var(--lh) - 0.18cqw), rgb(70 110 170 / 0.28) calc(var(--lh) - 0.18cqw), rgb(70 110 170 / 0.28) var(--lh))",
          backgroundPositionY: "1cqw",
        } as CSSProperties
      }
    >
      <span aria-hidden className="absolute inset-y-0 left-[9cqw] w-[0.2cqw] bg-[#d9604f]/45" />
      <div className={cn(hand, "relative pl-[5cqw] text-ink")} style={{ fontSize: `${size}cqw`, lineHeight: "var(--lh)" }}>
        {label && <p className="font-semibold text-[#b02e34]" style={{ fontSize: `${size * 1.25}cqw` }}>{label}</p>}
        {paras.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}

/** A photo in a white frame, taped to the page. */
function Polaroid({ image, caption, tilt, stamp, stampTone }: { image?: Img; caption?: string | null; tilt: number; stamp: string; stampTone: "navy" | "gold" }) {
  return (
    <div className="relative mx-auto w-[80cqw]" style={{ transform: `rotate(${tilt}deg)` }}>
      <span aria-hidden className="absolute -top-[2.4cqw] left-[6cqw] z-10 h-[5.4cqw] w-[17cqw] -rotate-[6deg] bg-[#e9d9a6]/80 shadow-[0_0.2cqw_0.6cqw_rgb(0_0_0/0.18)]" />
      <span aria-hidden className="absolute -top-[2.4cqw] right-[6cqw] z-10 h-[5.4cqw] w-[17cqw] rotate-[5deg] bg-[#e9d9a6]/80 shadow-[0_0.2cqw_0.6cqw_rgb(0_0_0/0.18)]" />
      <div className="bg-white p-[3cqw] pb-[2cqw] shadow-[0_1.4cqw_3.2cqw_-1cqw_rgb(40_25_5/0.45),0_0.2cqw_0.5cqw_rgb(0_0_0/0.15)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-mist">
          <SanityImage image={image} sizes="(min-width: 1024px) 460px, 90vw" placeholderIcon="tooth" />
        </div>
        <p className={cn(hand, "mt-[1.6cqw] text-center text-[5.8cqw] leading-none text-ink-soft")}>{caption}</p>
      </div>
      <span
        className={cn(
          "absolute -right-[2.2cqw] top-[1.5cqw] z-10 rotate-[9deg] rounded-[0.8cqw] border-[0.45cqw] px-[2.2cqw] py-[0.6cqw] text-[3.4cqw] font-extrabold uppercase tracking-[0.2em] backdrop-blur-[1px]",
          stampTone === "navy" ? "border-brand-800/80 bg-white/70 text-brand-800" : "border-gold-600/90 bg-white/75 text-gold-700",
        )}
      >
        {stamp}
      </span>
    </div>
  );
}

/** Right page of a story: the "before" photo, plus a small case file. */
export function BeforePhotoPage({ c, index, mag, pageNo }: { c: MagazineCase; index: number; mag: MagazinePage; pageNo: number }) {
  return (
    <PageShell side="right" pageNo={pageNo} label={`${mag.title} · Story ${String(index + 1).padStart(2, "0")}`}>
      <div className="absolute inset-x-0 top-[17cqw]">
        <Polaroid image={c.beforeImage} caption={c.beforeCaption} tilt={-2} stamp="Before" stampTone="navy" />
      </div>
      <div className="absolute inset-x-[10cqw] bottom-[11cqw] rounded-[1cqw] border-[0.2cqw] border-dashed border-ink/25 bg-white/50 px-[4cqw] py-[3cqw]">
        <p className="text-[2cqw] font-semibold uppercase tracking-[0.3em] text-ink-mute">Case file</p>
        <dl className="mt-[1.4cqw] grid grid-cols-[auto_1fr] gap-x-[3cqw] gap-y-[0.8cqw] text-[2.9cqw]">
          {c.treatmentLabel && (
            <>
              <dt className="text-ink-mute">Treatment</dt>
              <dd className="font-semibold text-ink">{c.treatmentLabel}</dd>
            </>
          )}
          {c.duration && (
            <>
              <dt className="text-ink-mute">Took</dt>
              <dd className="font-semibold text-ink">{c.duration}</dd>
            </>
          )}
          {c.patient && (
            <>
              <dt className="text-ink-mute">Patient</dt>
              <dd className="font-semibold text-ink">{[c.patient, c.patientMeta].filter(Boolean).join(" · ")}</dd>
            </>
          )}
        </dl>
      </div>
    </PageShell>
  );
}

/** Left page of a story: the "after" photo and a highlighted line from the diary. */
export function AfterPhotoPage({ c, index, mag, pageNo }: { c: MagazineCase; index: number; mag: MagazinePage; pageNo: number }) {
  return (
    <PageShell side="left" pageNo={pageNo} label={`${mag.title} · Story ${String(index + 1).padStart(2, "0")}`}>
      <div className="absolute inset-x-0 top-[17cqw]">
        <Polaroid image={c.afterImage} caption={c.afterCaption} tilt={1.6} stamp="After" stampTone="gold" />
      </div>
      {c.pullQuote && (
        <blockquote className="absolute inset-x-[11cqw] bottom-[12cqw] text-center">
          <span aria-hidden className="font-display block text-[12cqw] leading-[0.5] text-gold-500">&ldquo;</span>
          <p className="font-display mt-[1cqw] text-[5.2cqw] italic leading-[1.22] text-ink">{c.pullQuote}</p>
        </blockquote>
      )}
    </PageShell>
  );
}

/** Right page of a story: the diary entry written afterwards, a note from the clinic, and a way to book. */
export function DiaryAfterPage({ c, index, mag, pageNo }: { c: MagazineCase; index: number; mag: MagazinePage; pageNo: number }) {
  const entry = c.afterEntry ?? "";
  const size = fit(entry, 54);
  return (
    <PageShell side="right" pageNo={pageNo} label={`${mag.title} · Story ${String(index + 1).padStart(2, "0")}`}>
      <div className="absolute inset-x-[5cqw] bottom-[10cqw] top-[12cqw] flex flex-col">
        <Notebook label={c.afterLabel} text={entry} size={size} className="shrink-0" />
        <div className="mt-[4.5cqw] px-[3cqw]">
          {c.doctorNote && (
            <div className="border-l-[0.7cqw] border-gold-400 bg-gold-50/80 py-[2.4cqw] pl-[4cqw] pr-[3cqw]">
              <p className="text-[2cqw] font-semibold uppercase tracking-[0.3em] text-gold-700">From the clinic</p>
              <p className="font-display mt-[1cqw] text-[3cqw] leading-[1.5] text-ink-soft">{c.doctorNote}</p>
            </div>
          )}
          <Link
            href={c.treatmentSlug ? `/book?treatment=${c.treatmentSlug}` : "/book"}
            className="group mt-[4cqw] inline-flex items-center gap-[2cqw] rounded-full bg-brand-950 px-[4.4cqw] py-[2.2cqw] text-[3cqw] font-semibold text-white shadow-[0_1cqw_2cqw_-0.8cqw_rgb(8_23_52/0.7)] transition-colors hover:bg-brand-800"
          >
            {c.treatmentLabel ? `Book: ${c.treatmentLabel}` : "Book a visit"}
            <ArrowRight className="size-[3.4cqw] text-gold-300 transition-transform group-hover:translate-x-[0.6cqw]" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

export function BackCoverPage({ mag, logoLight, clinicName }: { mag: MagazinePage; logoLight?: Img; clinicName: string }) {
  return (
    <Leather side="left">
      <div className="absolute inset-0 flex flex-col items-center px-[11cqw] pb-[10cqw] pt-[16cqw] text-center">
        <p className="text-[2.2cqw] font-semibold uppercase tracking-[0.36em] text-gold-200">{mag.title} · {mag.issue}</p>
        <h2 className="font-display text-gold mt-[5cqw] text-[9.4cqw] font-medium leading-[1.06]">{mag.backHeading}</h2>
        {mag.backText && <p className="mt-[5cqw] max-w-[66cqw] text-[3.3cqw] leading-[1.55] text-white/80">{mag.backText}</p>}
        <Link
          href="/book"
          className="mt-[7cqw] inline-flex items-center gap-[2cqw] rounded-full bg-[linear-gradient(135deg,#f1dca6,#cfa653_55%,#b88b3a)] px-[6cqw] py-[2.8cqw] text-[3.4cqw] font-semibold text-brand-950 shadow-[0_1.2cqw_3cqw_-1cqw_rgb(207_166_83/0.9)]"
        >
          {mag.backButton ?? "Book a visit"}
          <ArrowRight className="size-[3.8cqw]" />
        </Link>
        <div className="mt-auto flex flex-col items-center">
          <div className="w-[28cqw]">
            <Logo logoLight={logoLight} invert name={clinicName} className="h-auto w-full" />
          </div>
          {mag.disclaimer && <p className="mt-[4cqw] max-w-[68cqw] text-[2cqw] leading-relaxed text-white/55">{mag.disclaimer}</p>}
        </div>
      </div>
    </Leather>
  );
}
