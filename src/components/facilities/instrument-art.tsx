/**
 * Line drawings for the instruments we have no photo of. White lines with gold highlights, made to sit on the
 * dark navy panel. Each stroke draws itself in (see `.art-draw` in globals.css). The viewBox is 200 × 160.
 */

import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const GOLD = "#ddbe78";

/** A stroke that draws itself in. */
function P(props: SVGProps<SVGPathElement>) {
  return <path pathLength={1} className="art-draw" {...LINE} {...props} />;
}
/** A gold stroke that draws itself in. */
function G(props: SVGProps<SVGPathElement>) {
  return <P stroke={GOLD} {...props} />;
}
/** A dashed gold line, which fades in instead. */
function D(props: SVGProps<SVGPathElement>) {
  return <path className="art-fade" {...LINE} stroke={GOLD} strokeDasharray="2 6" strokeWidth={2} {...props} />;
}
const Star = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path className="art-fade" fill={GOLD} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" />
);

const TOOTH =
  "M8 3.5c-2.6 0-4.5 1.9-4.5 4.6 0 1.6.5 2.9 1.1 4.3.6 1.5.9 3.2 1.2 5 .3 1.9.8 3.1 1.9 3.1 1.3 0 1.6-1.5 1.9-3.1.3-1.5.7-3 2.4-3s2.1 1.5 2.4 3c.3 1.6.6 3.1 1.9 3.1 1.1 0 1.6-1.2 1.9-3.1.3-1.8.6-3.5 1.2-5 .6-1.4 1.1-2.7 1.1-4.3 0-2.7-1.9-4.6-4.5-4.6-1.6 0-2.6.8-4 .8s-2.4-.8-4-.8Z";

function Tooth({ x, y, s, gold }: { x: number; y: number; s: number; gold?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <P d={TOOTH} strokeWidth={2.2 / s} stroke={gold ? GOLD : "currentColor"} />
    </g>
  );
}

const art: Record<string, () => React.ReactElement> = {
  scanner: () => (
    <>
      <Tooth x={22} y={56} s={4.1} />
      <g transform="rotate(-32 150 60)">
        <P d="M118 38 h50 a11 11 0 0 1 0 22 h-50 Z" />
        <P d="M118 41 h-12 a5 5 0 0 0 -5 5 v2 a5 5 0 0 0 5 5 h12" />
        <G d="M130 49 h22" />
      </g>
      <D d="M26 72 Q66 34 118 80" />
      <D d="M18 96 Q52 124 96 126" />
      {[[56, 84], [74, 96], [92, 86], [64, 112], [84, 118]].map(([x, y]) => (
        <circle key={`${x}${y}`} className="art-fade" cx={x} cy={y} r={2.4} fill={GOLD} />
      ))}
      <Star x={168} y={118} />
    </>
  ),
  xray: () => (
    <>
      <circle className="art-fade" cx={24} cy={62} r={10} fill="none" stroke={GOLD} strokeWidth={2.2} />
      <circle className="art-fade" cx={24} cy={62} r={3.4} fill={GOLD} />
      <D d="M34 58 L168 38" />
      <D d="M34 66 L168 124" />
      <D d="M34 62 L168 82" />
      <P d="M158 34 h20 a4 4 0 0 1 4 4 v90 a4 4 0 0 1 -4 4 h-20 a4 4 0 0 1 -4 -4 v-90 a4 4 0 0 1 4 -4 Z" />
      <P d="M52 112 Q104 24 150 108" />
      <P d="M64 116 Q104 52 142 112" />
      {[66, 78, 90, 104, 118, 130].map((x, i) => (
        <P key={x} d={`M${x} ${112 - Math.abs(i - 2.5) * 6 - 20} v9`} />
      ))}
      <Star x={118} y={22} s={0.8} />
    </>
  ),
  rootcanal: () => (
    <>
      <Tooth x={26} y={30} s={5.4} />
      <D d="M72 88 Q68 112 66 134" />
      <D d="M108 88 Q112 112 114 134" />
      <G d="M90 16 V50 l7 5 -14 6 14 6 -14 6 14 6 -14 6 7 5" />
      <circle className="art-fade" cx={66} cy={136} r={4} fill={GOLD} />
      <circle className="art-ping" cx={66} cy={136} r={10} fill="none" stroke={GOLD} strokeWidth={1.6} />
      <P d="M150 36 h34 a6 6 0 0 1 6 6 v52 a6 6 0 0 1 -6 6 h-34 a6 6 0 0 1 -6 -6 v-52 a6 6 0 0 1 6 -6 Z" />
      <G d="M154 52 h26" />
      <P d="M154 66 h14 M154 78 h20 M154 90 h10" />
      <D d="M116 134 Q132 134 144 100" />
    </>
  ),
  chair: () => (
    <>
      <P d="M52 148 h96" />
      <P d="M100 148 V114" />
      <P d="M60 100 h66 a7 7 0 0 1 0 14 h-66 a7 7 0 0 1 0 -14 Z" />
      <rect className="art-draw-rect" x={36} y={40} width={16} height={72} rx={8} transform="rotate(-14 44 76)" {...LINE} />
      <rect className="art-draw-rect" x={22} y={26} width={24} height={14} rx={7} transform="rotate(-14 34 33)" {...LINE} />
      <rect className="art-draw-rect" x={122} y={100} width={40} height={13} rx={6.5} transform="rotate(16 122 106)" {...LINE} />
      <P d="M154 120 V40 Q154 18 130 18 H104" />
      <ellipse className="art-draw-rect" cx={98} cy={20} rx={16} ry={7} {...LINE} />
      <D d="M86 28 L68 68 M110 28 L128 68" />
      <path className="art-fade" d="M68 68 h60" stroke={GOLD} strokeWidth={2} strokeLinecap="round" />
      <Star x={176} y={128} s={0.8} />
    </>
  ),
  implant: () => (
    <>
      <P d="M84 14 h32 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -10 10 h-32 a10 10 0 0 1 -10 -10 v-14 a10 10 0 0 1 10 -10 Z" />
      <P d="M92 48 h16 v10 h-16 Z" />
      <P d="M89 58 h22 l-4 62 q-7 10 -14 0 Z" />
      <G d="M91 70 h18 M91 82 h18 M92 94 h16 M93 106 h14" />
      <P d="M22 62 Q58 52 86 60 M114 60 Q142 52 178 62" />
      <D d="M30 74 V140 H170 V74" />
      <Star x={158} y={30} s={0.9} />
      <Star x={40} y={34} s={0.7} />
    </>
  ),
  lab: () => (
    <>
      <circle className="art-draw-rect" cx={100} cy={80} r={36} {...LINE} />
      <ellipse className="art-draw-rect" cx={100} cy={80} rx={14} ry={36} {...LINE} />
      <P d="M64 80 h72 M70 62 h60 M70 98 h60" />
      {[[28, 36], [172, 30], [32, 128], [170, 128], [100, 12]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <D d={`M100 80 L${x} ${y}`} />
          <circle className="art-fade" cx={x} cy={y} r={6} fill="#0f2752" stroke={GOLD} strokeWidth={2.2} />
        </g>
      ))}
      <Tooth x={90} y={68} s={0.95} gold />
    </>
  ),
  dye: () => (
    <>
      <P d="M64 68 h54 a10 10 0 0 1 10 10 v50 a10 10 0 0 1 -10 10 h-54 a10 10 0 0 1 -10 -10 v-50 a10 10 0 0 1 10 -10 Z" />
      <P d="M80 68 V54 h22 V68" />
      <P d="M80 54 V36 a11 11 0 0 1 22 0 V54" />
      <G d="M62 104 h58" />
      <path className="art-fade" d="M91 4 q9 14 0 22 q-9 -8 0 -22 Z" transform="translate(48 16)" fill={GOLD} />
      <P d="M138 134 q16 -16 32 0 t24 -2 v12 h-56 Z" />
      <circle className="art-fade" cx={166} cy={128} r={5} fill={GOLD} />
      <circle className="art-ping" cx={166} cy={128} r={11} fill="none" stroke={GOLD} strokeWidth={1.6} />
    </>
  ),
  biopsy: () => (
    <>
      <P d="M28 98 h96 a4 4 0 0 1 4 4 v28 a4 4 0 0 1 -4 4 h-96 a4 4 0 0 1 -4 -4 v-28 a4 4 0 0 1 4 -4 Z" />
      <path className="art-fade" d="M46 118 q10 -14 24 -2 q12 10 26 -2 q8 -6 14 2" fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      <circle className="art-draw-rect" cx={134} cy={58} r={34} {...LINE} />
      <P d="M158 84 L184 116" strokeWidth={5} />
      {[[122, 50], [136, 44], [146, 62], [128, 70], [118, 62]].map(([x, y]) => (
        <circle key={`${x}${y}`} className="art-fade" cx={x} cy={y} r={4.5} fill="none" stroke={GOLD} strokeWidth={1.8} />
      ))}
      <Star x={36} y={40} s={0.8} />
    </>
  ),
  polisher: () => (
    <>
      <Tooth x={34} y={56} s={4} />
      <g transform="rotate(28 150 30)">
        <P d="M104 18 h60 a10 10 0 0 1 0 20 h-60 Z" />
        <G d="M116 28 h30" />
      </g>
      <P d="M104 40 L92 66" />
      <path className="art-fade" d="M80 66 q12 -8 24 0 q-2 10 -12 10 q-10 0 -12 -10 Z" fill="none" stroke={GOLD} strokeWidth={2.2} />
      <Star x={46} y={38} />
      <Star x={150} y={104} s={1.1} />
      <Star x={30} y={116} s={0.7} />
      <Star x={118} y={128} s={0.8} />
    </>
  ),
  sterilizer: () => (
    <>
      <P d="M38 62 h104 a10 10 0 0 1 10 10 v60 a10 10 0 0 1 -10 10 h-104 a10 10 0 0 1 -10 -10 v-60 a10 10 0 0 1 10 -10 Z" />
      <circle className="art-draw-rect" cx={82} cy={102} r={26} {...LINE} />
      <circle className="art-draw-rect" cx={82} cy={102} r={17} {...LINE} stroke={GOLD} />
      <P d="M98 90 h8" />
      <P d="M122 76 h18 v52 h-18 Z" />
      <circle className="art-fade" cx={131} cy={88} r={4} fill={GOLD} />
      <G d="M124 106 h14 M124 116 h14" />
      <path className="art-steam" d="M60 54 q-7 -9 0 -18 t0 -18" fill="none" stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" />
      <path className="art-steam" style={{ animationDelay: "0.5s" }} d="M82 54 q-7 -9 0 -18 t0 -18" fill="none" stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" />
      <path className="art-steam" style={{ animationDelay: "1s" }} d="M104 54 q-7 -9 0 -18 t0 -18" fill="none" stroke={GOLD} strokeWidth={2.2} strokeLinecap="round" />
      <rect className="art-draw-rect" x={164} y={50} width={14} height={80} rx={7} {...LINE} stroke={GOLD} />
      <D d="M160 56 l-8 -6 M160 90 h-10 M160 124 l-8 6" />
    </>
  ),
  laser: () => (
    <>
      <g transform="rotate(30 130 30)">
        <P d="M92 18 h66 a10 10 0 0 1 0 20 h-66 Z" />
        <P d="M92 24 H80 M92 32 H80" />
        <G d="M104 28 h34" />
      </g>
      <D d="M76 42 L56 98" />
      <circle className="art-ping" cx={54} cy={104} r={10} fill="none" stroke={GOLD} strokeWidth={1.6} />
      <Star x={54} y={104} s={1.2} />
      <path className="art-fade" d="M30 98 l8 -4 M30 116 l8 2 M72 92 l-4 -8 M78 112 l8 4" stroke={GOLD} strokeWidth={2} strokeLinecap="round" />
      <P d="M16 128 Q56 100 100 122 T184 118" />
      <Tooth x={116} y={90} s={1.6} />
    </>
  ),
};

export const ART_KEYS = Object.keys(art);

export function InstrumentArt({ name, className }: { name?: string | null; className?: string }) {
  const draw = art[name ?? ""] ?? art.scanner;
  return (
    <svg viewBox="0 0 200 160" aria-hidden className={cn("instrument-art", className)}>
      {draw()}
    </svg>
  );
}
