import type { Metadata } from "next";
import { getFacilitiesPage, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/page-hero";
import { FacilitySwitcher } from "@/components/facilities/facility-switcher";
import { PatientSafety } from "@/components/facilities/patient-safety";

export async function generateMetadata(): Promise<Metadata> {
  const f = await getFacilitiesPage();
  return pageMetadata({
    title: f.tabSafetyLabel || "Patient safety",
    description: "How instruments are sterilised, how X-ray dose is kept low, and how treatment is planned around pregnancy, diabetes, heart, kidney and liver conditions.",
    path: "/facilities/patient-safety",
  });
}

export default async function PatientSafetyPage() {
  const [data, settings] = await Promise.all([getFacilitiesPage(), getSettings()]);
  return (
    <>
      <PageHero
        eyebrow={data.tabSafetyText || "How we protect you"}
        title={data.tabSafetyLabel || "Patient safety"}
        intro={data.safetyIntro}
        crumbs={[
          { href: "/facilities", label: data.navLabel || "Facilities" },
          { href: "/facilities/patient-safety", label: data.tabSafetyLabel || "Patient safety" },
        ]}
        image={data.image}
      />
      <FacilitySwitcher data={data} current="safety" />
      <section className="bg-pearl py-14 sm:py-20">
        <div className="container-page">
          <PatientSafety data={data} whatsapp={settings.whatsapp} />
        </div>
      </section>
    </>
  );
}
