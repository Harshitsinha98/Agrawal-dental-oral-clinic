import type { Metadata } from "next";
import { getFacilitiesPage, getInstruments } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { FacilitiesView } from "@/components/facilities/facilities-view";
import { SpecialCare } from "@/components/facilities/special-care";

export async function generateMetadata(): Promise<Metadata> {
  const f = await getFacilitiesPage();
  return pageMetadata({
    title: f.navLabel || "Facilities",
    description: "The treatments, digital instruments and sterilisation and safety steps at Agrawal Dental & Oral Care, Bhopal.",
    path: "/facilities",
    seo: f.seo,
  });
}

export default async function FacilitiesPage() {
  const [data, instruments] = await Promise.all([getFacilitiesPage(), getInstruments()]);
  return (
    <>
      <PageHero eyebrow="Technology & care" title={data.heading ?? "Facilities"} intro={data.intro} crumbs={[{ href: "/facilities", label: data.navLabel || "Facilities" }]} image={data.image} className="pb-28 sm:pb-36" />
      <FacilitiesView data={data} instruments={instruments} />
      <section className="container-page pb-20 sm:pb-28">
        <SpecialCare data={data} />
      </section>
    </>
  );
}
