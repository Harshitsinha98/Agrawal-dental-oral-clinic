"use client";

/**
 * The Facilities overview: everything the clinic has (from the brochure), then three big cards that open
 * the Treatments, Instruments and Patient safety pages. Old links such as /facilities#safety are forwarded.
 */

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Facilities, Instrument } from "@/lib/types";
import { facilityLinks } from "@/lib/nav";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { facilityCards } from "./facility-switcher";

export function FacilitiesView({ data, instruments }: { data: Facilities; instruments: Instrument[] }) {
  // Links shared before the pages were split.
  useEffect(() => {
    const h = window.location.hash.slice(1);
    const to =
      h === "treatments" ? facilityLinks.treatments
      : h === "instruments" ? facilityLinks.instruments
      : h === "safety" ? facilityLinks.safety
      : h.startsWith("instrument-") ? `${facilityLinks.instruments}#${h.slice(11)}`
      : null;
    if (to) window.location.replace(to);
  }, []);

  return (
    <>
      {/* The three pages */}
      <section className="relative z-10 -mt-10 sm:-mt-14">
        <Stagger className="container-page grid gap-3 sm:grid-cols-3 sm:gap-4">
          {facilityCards(data).map(({ key, href, label, text, Icon }, i) => (
            <StaggerItem key={key}>
              <Link
                href={href}
                className="group relative flex h-full items-center gap-4 overflow-hidden rounded-[1.75rem] border border-line bg-white p-5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-lift sm:flex-col sm:items-start sm:gap-6 sm:p-7"
              >
                <span aria-hidden className="absolute inset-0 -z-0 origin-bottom scale-y-0 bg-brand-950 transition-transform duration-500 ease-out-soft group-hover:scale-y-100" />
                <span aria-hidden className="absolute -right-8 -top-8 size-32 rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.45),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-800 transition-colors duration-500 group-hover:bg-gold-300/15 group-hover:text-gold-200">
                  <Icon className="size-7" />
                </span>
                <span className="relative flex-1">
                  <span className="mb-1 hidden text-xs font-semibold tabular-nums text-gold-600 sm:block">0{i + 1}</span>
                  <span className="font-display block text-2xl font-medium leading-none text-ink transition-colors duration-500 group-hover:text-white sm:text-[1.75rem]">{label}</span>
                  {text && <span className="mt-2 block text-sm text-ink-mute transition-colors duration-500 group-hover:text-white/65">{text}</span>}
                </span>
                <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink transition-all duration-500 group-hover:border-gold-300/40 group-hover:bg-gold-300 group-hover:text-brand-950 sm:self-end">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Everything the clinic has */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="mb-10 max-w-2xl">
            <p className="eyebrow mb-4">
              <span className="h-px w-8 bg-gold-400" />
              At a glance
            </p>
            <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{data.glanceHeading}</h2>
            {data.glanceIntro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{data.glanceIntro}</p>}
          </Reveal>
          <Stagger as="ul" className="grid gap-3 md:grid-cols-2" gap={0.04}>
            {instruments.map((it, i) => (
              <StaggerItem as="li" key={it.slug}>
                <Link
                  href={`${facilityLinks.instruments}#${it.slug}`}
                  className="group flex min-h-16 w-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
                >
                  <span aria-hidden className="font-display text-xl text-gold-500 transition-transform duration-500 group-hover:rotate-90">
                    ✦
                  </span>
                  <span className="flex-1 text-[1rem] font-medium leading-snug text-ink">{it.brochureLine || it.title}</span>
                  <span className="hidden text-xs font-semibold tabular-nums text-ink-mute sm:block">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-ink-mute transition-colors group-hover:text-gold-600" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
