import type { Metadata } from "next";
import { getMagazineCases, getMagazinePage, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { MagazineBook } from "@/components/magazine/magazine-book";

export async function generateMetadata(): Promise<Metadata> {
  const m = await getMagazinePage();
  return pageMetadata({
    title: `${m.title}: ${m.subtitle ?? "patient diaries"}`,
    description: "Patient diaries with before and after photos, written in their own words, from Agrawal Dental & Oral Care, Bhopal.",
    path: "/magazine",
    seo: m.seo,
  });
}

export default async function MagazinePage() {
  const [mag, cases, settings] = await Promise.all([getMagazinePage(), getMagazineCases(), getSettings()]);
  return <MagazineBook mag={mag} cases={cases} logoLight={settings.logoLight} clinicName={settings.clinicName} />;
}
