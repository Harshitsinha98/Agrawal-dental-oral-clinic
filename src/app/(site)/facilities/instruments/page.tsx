import type { Metadata } from "next";
import { getFacilitiesPage, getInstruments, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { FacilitySwitcher } from "@/components/facilities/facility-switcher";
import { InstrumentsView } from "@/components/facilities/instruments-view";
import { Cta } from "@/components/home/cta";

export async function generateMetadata(): Promise<Metadata> {
  const f = await getFacilitiesPage();
  return pageMetadata({
    title: f.tabInstrumentsLabel || "Instruments",
    description: "Digital intraoral scanner, digital IOPA and OPG X-ray, root canal instruments, dental laser, sterilisation and more at Agrawal Dental & Oral Care, Bhopal.",
    path: "/facilities/instruments",
  });
}

export default async function InstrumentsPage() {
  const [data, instruments, settings] = await Promise.all([getFacilitiesPage(), getInstruments(), getSettings()]);
  return (
    <>
      <PageHero
        eyebrow={data.tabInstrumentsText || "The equipment behind it"}
        title={data.instrumentsHeading || "Instruments"}
        intro={data.instrumentsIntro}
        crumbs={[
          { href: "/facilities", label: data.navLabel || "Facilities" },
          { href: "/facilities/instruments", label: data.tabInstrumentsLabel || "Instruments" },
        ]}
        image={data.image}
      />
      <FacilitySwitcher data={data} current="instruments" />
      <section className="bg-pearl py-14 sm:py-20">
        <div className="container-page">
          <InstrumentsView instruments={instruments} />
        </div>
      </section>
      <Cta heading="Want to see the equipment in person?" intro="Book a check-up. The doctor will show you your X-ray or scan on the screen and explain what it means." phone={settings.phone} />
    </>
  );
}
