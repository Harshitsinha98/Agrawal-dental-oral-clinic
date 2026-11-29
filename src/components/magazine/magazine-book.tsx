"use client";

/**
 * The magazine. The book sits pinned in the middle of the screen while you scroll, and the scroll
 * position turns the pages: each leaf swings about the spine in 3D, with a shadow that follows it.
 *
 *  - Wide screens show a two-page spread. The closed book (just the cover) slides to the centre,
 *    opens as the first leaf turns, and closes again on the back cover at the end.
 *  - Phones show one page at a time, and each page flips away to the left.
 *  - With "reduce motion" there is no pinned book: the pages are simply laid out one after another.
 *
 * Prev/Next buttons, the arrow keys and the contents page all scroll to the right spot.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cubicBezier, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ChevronLeft, ChevronRight, MousePointerClick } from "lucide-react";
import type { Img, MagazineCase, MagazinePage } from "@/lib/types";
import { Aurora } from "@/components/fx/aurora";
import { cn } from "@/lib/utils";
import { AfterPhotoPage, BackCoverPage, BeforePhotoPage, ContentsPage, CoverPage, DiaryAfterPage, DiaryBeforePage, EditorPage, SideContext, type Side } from "./pages";

type PageDef = { key: string; side: Side; node: ReactNode };

const turn = cubicBezier(0.5, 0, 0.2, 1);
const backface = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 880px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

type Props = { mag: MagazinePage; cases: MagazineCase[]; logoLight?: Img; clinicName: string };

/** The printed sides in reading order: cover, contents, editor's note, four sides per story, back cover. */
function buildPages({ mag, cases, logoLight, clinicName }: Props, jump: (side: number) => void): { pages: PageDef[]; starts: number[] } {
  const starts = cases.map((_, k) => 3 + 4 * k);
  const pages: PageDef[] = [
    { key: "cover", side: "right", node: <CoverPage mag={mag} logoLight={logoLight} clinicName={clinicName} /> },
    { key: "contents", side: "left", node: <ContentsPage mag={mag} cases={cases} startSides={starts} onJump={jump} pageNo={2} /> },
    { key: "editor", side: "right", node: <EditorPage mag={mag} pageNo={3} clinicName={clinicName} /> },
  ];
  cases.forEach((c, k) => {
    const s = starts[k];
    const id = c._id ?? c.title;
    pages.push(
      { key: `${id}-diary-before`, side: "left", node: <DiaryBeforePage c={c} index={k} mag={mag} pageNo={s + 1} /> },
      { key: `${id}-photo-before`, side: "right", node: <BeforePhotoPage c={c} index={k} mag={mag} pageNo={s + 2} /> },
      { key: `${id}-photo-after`, side: "left", node: <AfterPhotoPage c={c} index={k} mag={mag} pageNo={s + 3} /> },
      { key: `${id}-diary-after`, side: "right", node: <DiaryAfterPage c={c} index={k} mag={mag} pageNo={s + 4} /> },
    );
  });
  pages.push({ key: "back", side: "left", node: <BackCoverPage mag={mag} logoLight={logoLight} clinicName={clinicName} /> });
  return { pages, starts };
}

export function MagazineBook(props: Props) {
  const reduce = useReducedMotion();
  const wide = useWide();
  const containerRef = useRef<HTMLElement>(null);
  const jumpRef = useRef<(side: number) => void>(() => {});
  const { pages, starts } = useMemo(() => buildPages(props, (s) => jumpRef.current(s)), [props]);

  // Wide: a leaf has a front and a back, so a spread is two sides. Narrow: every side is its own leaf.
  const leaves = useMemo(() => (wide ? Array.from({ length: pages.length / 2 }, (_, i) => ({ front: pages[2 * i], back: pages[2 * i + 1] })) : pages.map((p) => ({ front: p, back: null as PageDef | null }))), [wide, pages]);
  const n = leaves.length;
  const F = wide ? n : n - 1; // leaves that actually turn

  const { scrollYProgress: progress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const [flips, setFlips] = useState(0);
  useMotionValueEvent(progress, "change", (v) => setFlips(Math.min(F, Math.max(0, Math.round(v * F)))));

  const goTo = useCallback(
    (j: number) => {
      const el = containerRef.current;
      if (!el) return;
      const target = Math.min(F, Math.max(0, j));
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + (target / F) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
    },
    [F],
  );
  // Turns needed to show a given printed side.
  const flipsFor = useCallback((side: number) => (wide ? Math.ceil(side / 2) : side), [wide]);
  useEffect(() => {
    jumpRef.current = (side) => goTo(flipsFor(side));
  }, [goTo, flipsFor]);

  // Arrow keys turn pages while the magazine is on screen.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") (e.preventDefault(), goTo(flips + 1));
      if (e.key === "ArrowLeft") (e.preventDefault(), goTo(flips - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, flips, goTo]);

  const { mag, clinicName } = props;

  if (reduce) return <StaticPages pages={pages} mag={mag} />;

  const label = wide
    ? flips === 0
      ? "Cover"
      : flips >= n
        ? "Back cover"
        : `Pages ${2 * flips}–${2 * flips + 1}`
    : `Page ${flips + 1}`;
  const pwVar = wide ? "min(46vw, calc((100svh - 200px) * 0.75), 640px)" : "min(88vw, calc((100svh - 300px) * 0.75), 440px)";
  const seg = 1 / Math.max(F, 1);

  return (
    <section
      ref={containerRef}
      aria-roledescription="book"
      aria-label={`${mag.title}, ${mag.subtitle ?? "magazine"}`}
      className="relative bg-brand-950"
      style={{ height: `calc(100svh + ${F * (wide ? 62 : 40)}svh)` }}
    >
      <div className={cn("sticky top-0 flex h-svh flex-col items-center overflow-hidden pt-[92px] text-white", wide ? "pb-4" : "pb-[88px]")} style={{ ["--pw" as string]: pwVar }}>
        <Aurora intensity="soft" className="z-0" />
        <h1 className="sr-only">
          {mag.title}: {mag.subtitle}
        </h1>

        <p aria-hidden className="relative z-10 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gold-300/90">
          {mag.title} <span className="mx-2 text-white/30">·</span> {mag.issue}
        </p>

        <SideContext.Provider value={wide ? null : "right"}>
          <div className="relative z-10 flex min-h-0 w-full flex-1 items-center justify-center">
            <Book wide={wide} leaves={leaves} F={F} n={n} progress={progress} seg={seg} flips={flips} goTo={goTo} />
          </div>
        </SideContext.Provider>

        <div className="relative z-10 flex w-full max-w-md items-center gap-3 px-4">
          <button type="button" onClick={() => goTo(flips - 1)} disabled={flips <= 0} aria-label="Previous page" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15 disabled:pointer-events-none disabled:opacity-30">
            <ChevronLeft className="size-5" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            {flips === 0 && mag.hint ? (
              <p className="inline-flex items-center gap-2 text-sm font-medium text-gold-200">
                <MousePointerClick className="size-4 animate-bounce" />
                {mag.hint}
              </p>
            ) : (
              <p className="text-sm font-medium text-white/80">{label}</p>
            )}
            <div className="mx-auto mt-2 h-px w-40 bg-white/15">
              <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-gold-300" />
            </div>
          </div>
          <button type="button" onClick={() => goTo(flips + 1)} disabled={flips >= F} aria-label="Next page" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:bg-white/15 disabled:pointer-events-none disabled:opacity-30">
            <ChevronRight className="size-5" />
          </button>
        </div>
        <span className="sr-only">{clinicName}</span>
      </div>
    </section>
  );
}

type Leaf = { front: PageDef; back: PageDef | null };

function Book({ wide, leaves, F, n, progress, seg, flips, goTo }: { wide: boolean; leaves: Leaf[]; F: number; n: number; progress: MotionValue<number>; seg: number; flips: number; goTo: (j: number) => void }) {
  // The closed book is just the cover: centre it, then ease it to the middle as it opens, and back to the left page at the end.
  const shift = useTransform(progress, [0.1 * seg, 0.9 * seg, (F - 0.9) * seg, (F - 0.1) * seg], wide ? ["-25%", "0%", "0%", "25%"] : ["0%", "0%", "0%", "0%"]);
  const leftBoard = useTransform(progress, [0.1 * seg, 0.5 * seg], [0, 1]);
  const rightBoard = useTransform(progress, [(F - 0.5) * seg, (F - 0.1) * seg], [1, 0]);

  return (
    <div className="relative" style={{ width: wide ? "calc(var(--pw) * 2)" : "var(--pw)", height: "calc(var(--pw) * 4 / 3)" }}>
      <motion.div style={{ x: shift }} className="absolute inset-0">
        {/* Table shadow */}
        <div aria-hidden className="absolute inset-x-[3%] -bottom-[4.5%] h-[7%] rounded-[50%] bg-black/60 blur-2xl" />
        {/* Leather boards behind the pages */}
        {wide ? (
          <>
            <motion.div aria-hidden style={{ opacity: leftBoard }} className="leather absolute -bottom-[1.4%] -top-[1.4%] left-[-1%] right-1/2 rounded-l-[1.4%] shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/0.7)]" />
            <motion.div aria-hidden style={{ opacity: rightBoard }} className="leather absolute -bottom-[1.4%] -top-[1.4%] left-1/2 right-[-1%] rounded-r-[1.4%] shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/0.7)]" />
          </>
        ) : (
          <div aria-hidden className="leather absolute -inset-[1.6%] rounded-[1.2%] shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/0.7)]" />
        )}
        {leaves.map((leaf, i) => (
          <LeafView key={leaf.front.key} i={i} n={n} F={F} progress={progress} leaf={leaf} wide={wide} />
        ))}
        {/* Click the outer edge of a page to turn it, like a real book */}
        {wide && (
          <>
            <button type="button" tabIndex={-1} aria-hidden onClick={() => goTo(flips - 1)} disabled={flips <= 0} className="absolute inset-y-0 left-0 z-[200] w-[3.5%] cursor-w-resize disabled:pointer-events-none" />
            <button type="button" tabIndex={-1} aria-hidden onClick={() => goTo(flips + 1)} disabled={flips >= F} className="absolute inset-y-0 right-0 z-[200] w-[3.5%] cursor-e-resize disabled:pointer-events-none" />
          </>
        )}
      </motion.div>
    </div>
  );
}

function LeafView({ i, n, F, progress, leaf, wide }: { i: number; n: number; F: number; progress: MotionValue<number>; leaf: Leaf; wide: boolean }) {
  const seg = 1 / Math.max(F, 1);
  const turns = i < F;
  const angle = useTransform(progress, turns ? [(i + 0.1) * seg, (i + 0.9) * seg] : [0, 1], turns ? [0, -180] : [0, 0], { ease: turn });
  const z = useTransform(angle, (v) => (v < -90 ? i + 1 : n - i + 1));
  const frontShade = useTransform(angle, [0, -90], [0, 0.6]);
  const backShade = useTransform(angle, [-90, -180], [0.6, 0]);
  const castRight = useTransform(angle, [0, -50, -90], [0, 0.9, 0]);
  const castLeft = useTransform(angle, [-90, -130, -180], [0, 0.9, 0]);
  // The closed book is only its cover: the pages inside appear as the cover starts to open, so no sliver shows at the edge.
  const reveal = useTransform(progress, [0, 0.1 * seg], [0, 1]);
  // ...and as the back cover closes, the pages under it go, for the same reason.
  const hideEnd = useTransform(progress, [(F - 0.5) * seg, (F - 0.1) * seg], [1, 0]);
  const fade = useTransform([reveal, hideEnd], ([a, b]) => (i >= 1 ? (a as number) : 1) * (wide && i < F - 1 ? (b as number) : 1));

  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ zIndex: z, perspective: "2600px", opacity: fade }}>
      {wide && (
        <>
          <motion.div aria-hidden style={{ opacity: castRight }} className="absolute left-1/2 top-0 h-full w-1/2 bg-gradient-to-r from-black/50 via-black/10 to-transparent" />
          <motion.div aria-hidden style={{ opacity: castLeft }} className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-l from-black/50 via-black/10 to-transparent" />
        </>
      )}
      <motion.div style={{ rotateY: angle, transformOrigin: "left center", transformStyle: "preserve-3d" }} className={cn("pointer-events-auto", wide ? "absolute left-1/2 top-0 h-full w-1/2" : "absolute inset-0")}>
        <div className="absolute inset-0" style={backface}>
          {leaf.front.node}
          <motion.div aria-hidden style={{ opacity: frontShade }} className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/0 via-black/25 to-black/70" />
        </div>
        {leaf.back && (
          <div className="absolute inset-0" style={{ ...backface, transform: "rotateY(180deg)" }}>
            {leaf.back.node}
            <motion.div aria-hidden style={{ opacity: backShade }} className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/0 via-black/25 to-black/70" />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/** For visitors who prefer reduced motion: the same pages, laid out one after another. */
function StaticPages({ pages, mag }: { pages: PageDef[]; mag: MagazinePage }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 px-4 pb-24 pt-36 text-white">
      <Aurora intensity="soft" className="-z-10" />
      <h1 className="font-display text-gold text-center text-6xl font-medium sm:text-7xl">{mag.title}</h1>
      <p className="mt-3 text-center text-gold-200/90">{[mag.subtitle, mag.issue].filter(Boolean).join(" · ")}</p>
      <SideContext.Provider value="right">
        <div className="mx-auto mt-14 grid max-w-5xl gap-8 sm:grid-cols-2">
          {pages.map((p) => (
            <div key={p.key} className="mx-auto aspect-[3/4] w-full max-w-[460px] overflow-hidden rounded-xl shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/0.7)]">
              {p.node}
            </div>
          ))}
        </div>
      </SideContext.Provider>
    </section>
  );
}
