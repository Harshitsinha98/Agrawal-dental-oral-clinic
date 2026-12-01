import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";
import type { Facilities } from "@/lib/types";
import { facilityLinks } from "@/lib/nav";
import { Reveal } from "@/components/ui/motion";

/** The brochure's "medically compromised patients" line, with a link to the patient safety page. */
export function SpecialCare({ data }: { data: Facilities }) {
  if (!data.specialCareHeading) return null;
  return (
    <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-950 to-brand-800 p-7 text-white sm:p-10">
      <span aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.35),transparent_70%)]" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30">
          <HeartPulse className="size-7" />
        </span>
        <div className="flex-1">
          <h2 className="font-display text-2xl font-medium sm:text-3xl">{data.specialCareHeading}</h2>
          {data.specialCareText && <p className="mt-2 max-w-3xl leading-relaxed text-white/75">{data.specialCareText}</p>}
        </div>
        <Link href={`${facilityLinks.safety}#health`} className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold ring-1 ring-white/20 transition-colors hover:bg-white/20">
          See how
          <ArrowRight className="size-4 text-gold-300 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Reveal>
  );
}
