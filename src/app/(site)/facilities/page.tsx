import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";
import { getFacilitiesPage, getInstruments, getSettings, getTreatments } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { FacilitiesView } from "@/components/facilities/facilities-view";
import { TreatmentCard } from "@/components/treatments/treatment-card";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";

export async function generateMetadata(): Promise<Metadata> {
  const f = await getFacilitiesPage();
  return pageMetadata({
    title: f.heading || "Facilities",
    description: "The treatments, digital instruments and sterilisation and safety steps at Agrawal Dental & Oral Care, Bhopal.",
    path: "/facilities",
    seo: f.seo,
  });
}

export default async function FacilitiesPage() {
  const [data, instruments, treatments, settings] = await Promise.all([getFacilitiesPage(), getInstruments(), getTreatments(), getSettings()]);

  const treatmentsPanel = (
    <div>
      <Reveal className="mb-10 max-w-2xl">
        <h2 className="font-display text-[2rem] font-medium leading-[1.08] text-ink sm:text-5xl">{data.treatmentsHeading}</h2>
        {data.treatmentsIntro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{data.treatmentsIntro}</p>}
      </Reveal>
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {treatments.map((t) => (
          <StaggerItem key={t.slug}>
            <TreatmentCard t={t} />
          </StaggerItem>
        ))}
      </Stagger>
      {data.specialCareHeading && (
        <Reveal className="relative mt-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-950 to-brand-800 p-7 text-white sm:p-10">
          <span aria-hidden className="absolute -right-10 -top-10 size-48 rounded-full bg-[radial-gradient(circle,rgb(207_166_83/0.35),transparent_70%)]" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-300/15 text-gold-200 ring-1 ring-gold-300/30">
              <HeartPulse className="size-7" />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-2xl font-medium sm:text-3xl">{data.specialCareHeading}</h3>
              {data.specialCareText && <p className="mt-2 max-w-3xl leading-relaxed text-white/75">{data.specialCareText}</p>}
            </div>
            <Link href="/facilities#safety" className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white/10 px-5 text-sm font-semibold ring-1 ring-white/20 transition-colors hover:bg-white/20">
              See how
              <ArrowRight className="size-4 text-gold-300 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      )}
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/book" variant="primary">
          Book a visit
        </Button>
        <Button href="/treatments" variant="outline" arrow>
          Open the full treatments page
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Technology & care" title={data.heading ?? "Facilities"} intro={data.intro} crumbs={[{ href: "/facilities", label: "Facilities" }]} image={data.image} />
      <FacilitiesView data={data} instruments={instruments} treatments={treatmentsPanel} whatsapp={settings.whatsapp} />
    </>
  );
}
