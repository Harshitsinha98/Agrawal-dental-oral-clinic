"use client";

/**
 * The Facilities page body: a list of everything the clinic has (from the brochure), then three big buttons
 * that switch between Treatments, Instruments and Patient safety. Each tab can be opened with a link such as
 * /facilities#safety or /facilities#instrument-dental-laser, and tapping a facility in the list opens it.
 */

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ShieldCheck, Stethoscope, Wrench } from "lucide-react";
import type { Facilities, Instrument } from "@/lib/types";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { InstrumentExplorer } from "./instrument-explorer";
import { PatientSafety } from "./patient-safety";

type Tab = "treatments" | "instruments" | "safety";

export function FacilitiesView({ data, instruments, treatments, whatsapp }: { data: Facilities; instruments: Instrument[]; treatments: ReactNode; whatsapp?: string | null }) {
  const [tab, setTab] = useState<Tab>("treatments");
  const [slug, setSlug] = useState(instruments[0]?.slug ?? "");

  const apply = useCallback(
    (hash: string) => {
      const h = hash.replace(/^#/, "");
      if (h === "treatments" || h === "instruments" || h === "safety") setTab(h);
      else if (h.startsWith("instrument-") && instruments.some((i) => i.slug === h.slice(11))) {
        setTab("instruments");
        setSlug(h.slice(11));
      }
    },
    [instruments],
  );

  useEffect(() => {
    apply(window.location.hash);
    const on = () => apply(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [apply]);

  const go = (next: Tab, nextSlug?: string, scroll = false) => {
    setTab(next);
    if (nextSlug) setSlug(nextSlug);
    history.replaceState(null, "", `#${nextSlug ? `instrument-${nextSlug}` : next}`);
    if (scroll) document.getElementById("facility-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const tabs: { key: Tab; label: string; text?: string | null; Icon: typeof Stethoscope }[] = [
    { key: "treatments", label: data.tabTreatmentsLabel ?? "Treatments", text: data.tabTreatmentsText, Icon: Stethoscope },
    { key: "instruments", label: data.tabInstrumentsLabel ?? "Instruments", text: data.tabInstrumentsText, Icon: Wrench },
    { key: "safety", label: data.tabSafetyLabel ?? "Patient safety", text: data.tabSafetyText, Icon: ShieldCheck },
  ];

  return (
    <>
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
                <button
                  type="button"
                  onClick={() => go("instruments", it.slug, true)}
                  className="group flex min-h-16 w-full items-center gap-4 rounded-2xl border border-line bg-white px-5 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-soft"
                >
                  <span aria-hidden className="font-display text-xl text-gold-500 transition-transform duration-500 group-hover:rotate-90">
                    ✦
                  </span>
                  <span className="flex-1 text-[1rem] font-medium leading-snug text-ink">{it.brochureLine || it.title}</span>
                  <span className="hidden text-xs font-semibold tabular-nums text-ink-mute sm:block">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-ink-mute transition-colors group-hover:text-gold-600" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* The three buttons */}
      <section id="facility-tabs" className="scroll-mt-24 border-t border-line bg-pearl pb-20 pt-14 sm:pb-28 sm:pt-20">
        <div className="container-page">
          <div role="tablist" aria-label="Facilities" className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {tabs.map(({ key, label, text, Icon }) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={active}
                  aria-controls={`panel-${key}`}
                  onClick={() => go(key)}
                  className={cn("group relative flex items-center gap-4 overflow-hidden rounded-[1.5rem] border p-5 text-left transition-colors sm:flex-col sm:items-start sm:gap-5 sm:p-6", active ? "border-transparent text-white" : "border-line bg-white text-ink hover:border-gold-300")}
                >
                  {active && <motion.span layoutId="facility-tab-bg" transition={{ type: "spring", bounce: 0.18, duration: 0.55 }} className="absolute inset-0 -z-0 bg-brand-950 ring-1 ring-gold-300/40" />}
                  {active && <span aria-hidden className="absolute -right-6 -top-6 size-28 rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.4),transparent_70%)]" />}
                  <span className={cn("relative grid size-12 shrink-0 place-items-center rounded-2xl transition-colors", active ? "bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30" : "bg-brand-50 text-brand-800 group-hover:bg-gold-50 group-hover:text-gold-700")}>
                    <Icon className="size-6" />
                  </span>
                  <span className="relative">
                    <span className="font-display block text-2xl font-medium leading-none">{label}</span>
                    {text && <span className={cn("mt-1.5 block text-sm", active ? "text-white/65" : "text-ink-mute")}>{text}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 sm:mt-16">
            <div role="tabpanel" id="panel-treatments" aria-labelledby="tab-treatments" hidden={tab !== "treatments"} className={cn(tab === "treatments" && "animate-[art-fade_0.5s_ease]")}>
              {treatments}
            </div>
            <div role="tabpanel" id="panel-instruments" aria-labelledby="tab-instruments" hidden={tab !== "instruments"} className={cn(tab === "instruments" && "animate-[art-fade_0.5s_ease]")}>
              <Reveal className="mb-10 max-w-2xl">
                <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{data.instrumentsHeading}</h2>
                {data.instrumentsIntro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{data.instrumentsIntro}</p>}
              </Reveal>
              <InstrumentExplorer instruments={instruments} selected={slug} onSelect={(s) => go("instruments", s)} onOpenSafety={() => go("safety", undefined, true)} />
            </div>
            <div role="tabpanel" id="panel-safety" aria-labelledby="tab-safety" hidden={tab !== "safety"} className={cn(tab === "safety" && "animate-[art-fade_0.5s_ease]")}>
              <PatientSafety data={data} active={tab === "safety"} whatsapp={whatsapp} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
