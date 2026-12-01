import "server-only";
import { cache } from "react";
import { fetchSanity } from "@/sanity/client";
import * as q from "@/sanity/queries";
import * as d from "@/content/defaults";
import type { AboutPage, BlogPage, BlogPost, Chatbot, Doctor, Facilities, Faqs, Gallery, Homepage, Instrument, MagazineCase, MagazinePage, Reviews, Section, Settings, Treatment } from "./types";

/** Uses the Sanity value unless it is missing or blank, then the default. */
function merge<T extends object>(fallback: T, doc: Partial<T> | null | undefined): T {
  if (!doc) return fallback;
  const out = { ...fallback } as Record<string, unknown>;
  for (const [key, value] of Object.entries(doc)) {
    if (value === null || value === undefined || value === "") continue;
    out[key] = value;
  }
  return out as T;
}

export const getSettings = cache(async (): Promise<Settings> => {
  const doc = await fetchSanity<Partial<Settings>>(q.settingsQuery);
  const s = merge(d.defaultSettings, doc);
  if (!s.hours?.length) s.hours = d.defaultSettings.hours;
  s.pageImages = merge(d.defaultSettings.pageImages ?? {}, s.pageImages ?? {});
  return s;
});

/**
 * Section types added to the site after the doctor's home page was set up in Sanity
 * would otherwise never appear. Any default section whose type is missing from the
 * Sanity list is slotted in after the section that precedes it in the defaults.
 * Once it is added in the Studio, the Studio's order and "Show this section" win.
 */
function withNewSections(sections: Section[]): Section[] {
  const out = [...sections];
  const present = new Set(out.map((s) => s._type));
  d.defaultHomepage.sections.forEach((def, i) => {
    if (present.has(def._type)) return;
    const prevType = d.defaultHomepage.sections[i - 1]?._type;
    const at = prevType ? out.findIndex((s) => s._type === prevType) : -1;
    out.splice(at + 1, 0, def);
    present.add(def._type);
  });
  return out;
}

export const getHomepage = cache(async (): Promise<Homepage> => {
  const doc = await fetchSanity<Partial<Homepage>>(q.homepageQuery);
  const hero = merge(d.defaultHomepage.hero, doc?.hero);
  if (!hero.slides?.length) hero.slides = d.defaultHomepage.hero.slides;
  return {
    hero,
    sections: doc?.sections?.length ? withNewSections(doc.sections) : d.defaultHomepage.sections,
    seo: doc?.seo ?? null,
  };
});

export const getTreatments = cache(async (): Promise<Treatment[]> => {
  const docs = await fetchSanity<Treatment[]>(q.treatmentsQuery);
  if (!docs?.length) return d.defaultTreatments;
  // Blank fields (e.g. no photo uploaded yet) fall back to the starting content for the same page.
  return docs.map((t) => {
    const def = d.defaultTreatments.find((x) => x.slug === t.slug);
    return def ? merge(def, t) : t;
  });
});

export const getTreatment = cache(async (slug: string): Promise<Treatment | null> => {
  const list = await getTreatments();
  return list.find((t) => t.slug === slug) ?? null;
});

export const getDoctors = cache(async (): Promise<Doctor[]> => {
  const docs = await fetchSanity<Doctor[]>(q.doctorsQuery);
  return docs?.length ? docs : d.defaultDoctors;
});

export const getAbout = cache(async (): Promise<AboutPage> => merge(d.defaultAbout, await fetchSanity<Partial<AboutPage>>(q.aboutQuery)));

export const getGallery = cache(async (): Promise<Gallery> => {
  const g = merge(d.defaultGallery, await fetchSanity<Partial<Gallery>>(q.galleryQuery));
  return { ...g, photos: g.photos ?? [], beforeAfter: g.beforeAfter ?? [] };
});

export const getReviews = cache(async (): Promise<Reviews> => {
  const r = merge(d.defaultReviews, await fetchSanity<Partial<Reviews>>(q.reviewsQuery));
  return { ...r, items: r.items ?? [] };
});

export const getFaqs = cache(async (): Promise<Faqs> => {
  const f = merge(d.defaultFaqs, await fetchSanity<Partial<Faqs>>(q.faqsQuery));
  return { ...f, items: f.items ?? [] };
});

export const getBlogPage = cache(async (): Promise<BlogPage> => merge(d.defaultBlogPage, await fetchSanity<Partial<BlogPage>>(q.blogPageQuery)));

/** Published posts, newest first. Falls back to the starter articles until the first post is published in Sanity. */
export const getPosts = cache(async (): Promise<BlogPost[]> => {
  const docs = await fetchSanity<BlogPost[]>(q.blogPostsQuery);
  const list = docs?.length ? docs : d.defaultBlogPosts;
  return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
});

export const getPost = cache(async (slug: string): Promise<BlogPost | null> => {
  const doc = await fetchSanity<BlogPost>(q.blogPostQuery, { slug });
  if (doc) return doc;
  return d.defaultBlogPosts.find((p) => p.slug === slug) ?? null;
});

export const getMagazinePage = cache(async (): Promise<MagazinePage> => merge(d.defaultMagazinePage, await fetchSanity<Partial<MagazinePage>>(q.magazinePageQuery)));

/**
 * Stories with the patient's permission ticked, in order. The starter stories show only while there
 * is not a single story document in Sanity, so unticking permission on every story empties the
 * magazine instead of bringing the samples back.
 */
export const getMagazineCases = cache(async (): Promise<MagazineCase[]> => {
  const res = await fetchSanity<{ total: number; cases: (MagazineCase & { treatmentTitle?: string | null })[] }>(q.diaryCasesQuery);
  if (!res || res.total === 0) return d.defaultMagazineCases;
  return res.cases.map((c) => ({ ...c, treatmentLabel: c.treatmentLabel || c.treatmentTitle || null }));
});

export const getFacilitiesPage = cache(async (): Promise<Facilities> => merge(d.defaultFacilities, await fetchSanity<Partial<Facilities>>(q.facilitiesPageQuery)));

export const getInstruments = cache(async (): Promise<Instrument[]> => {
  const docs = await fetchSanity<Instrument[]>(q.instrumentsQuery);
  return docs?.length ? docs : d.defaultInstruments;
});

export const getChatbot = cache(async (): Promise<Chatbot> => merge(d.defaultChatbot, await fetchSanity<Partial<Chatbot>>(q.chatbotQuery)));
