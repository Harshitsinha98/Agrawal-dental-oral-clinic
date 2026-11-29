"use client";

/**
 * "Powered by Infiskies" credit shown under the logo in the navbar. Ported from the Linda Donkers
 * site and recoloured to this site's palette: gold and brand blue instead of sky blue. The mark
 * draws itself in, a comet of light loops the infinity path, the letters ripple, and hovering
 * scrambles the name before it locks back in. Everything stops for "reduce motion".
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const BRAND = "INFISKIES";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/";

/** Hover "decode" effect: letters scramble, then lock in left to right. */
function useScramble(target: string) {
  const [text, setText] = useState(target);
  const timer = useRef<number | null>(null);

  const run = useCallback(() => {
    if (timer.current) window.clearInterval(timer.current);
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame++;
      const locked = Math.floor(frame / 2);
      setText(
        target
          .split("")
          .map((c, i) => (i < locked ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (locked >= target.length && timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
      }
    }, 40);
  }, [target]);

  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    [],
  );

  return [text, run] as const;
}

/** Infinity path (figure-eight crossing at the centre). */
const INFINITY =
  "M50 25 C42 14 32 8 22 8 C12 8 6 16 6 25 C6 34 12 42 22 42 C32 42 42 36 50 25 C58 14 68 8 78 8 C88 8 94 16 94 25 C94 34 88 42 78 42 C68 42 58 36 50 25 Z";

function Mark({ light }: { light: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 50" aria-hidden className="ifx-mark h-[1.45em] w-[2.9em] shrink-0 overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0%" stopColor={light ? "#e9d5a6" : "#84a6d7"} />
          <stop offset="50%" stopColor={light ? "#ddbe78" : "#2f63ad"} />
          <stop offset="100%" stopColor={light ? "#e9d5a6" : "#84a6d7"} />
        </linearGradient>
      </defs>
      <path className="ifx-mark-fill" d={INFINITY} fill={`url(#${id})`} />
      <motion.path
        d={INFINITY}
        fill="none"
        stroke={light ? "#ffffff" : "#081734"}
        strokeWidth={7}
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.4, ease: [0.65, 0, 0.35, 1] }}
      />
      <path className="ifx-mark-comet" d={INFINITY} pathLength={100} fill="none" strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}

export function PoweredByInfiskies({ light = false, className }: { light?: boolean; className?: string }) {
  const [text, scramble] = useScramble(BRAND);
  return (
    <a
      href="https://infiskies.com"
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={scramble}
      onFocus={scramble}
      aria-label="Powered by Infiskies"
      className={cn("ifx group inline-flex w-fit items-center gap-1 whitespace-nowrap text-[0.5rem] font-semibold uppercase tracking-[0.26em] sm:text-[0.54rem]", light && "ifx--light", className)}
    >
      <span aria-hidden className={cn("transition-colors duration-300", light ? "text-white/55 group-hover:text-white/85" : "text-ink-mute group-hover:text-ink-soft")}>
        Powered by
      </span>
      <Mark light={light} />
      <span aria-hidden className="ifx-word relative inline-flex font-bold">
        {text.split("").map((c, i) => (
          <span key={i} className="ifx-letter" style={{ animationDelay: `${i * 0.11}s` }}>
            {c}
          </span>
        ))}
        <span className="ifx-underline" />
      </span>
    </a>
  );
}
