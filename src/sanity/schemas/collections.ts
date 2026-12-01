import { UserIcon } from "@sanity/icons/User";
import { ActivityIcon } from "@sanity/icons/Activity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { BookIcon } from "@sanity/icons/Book";
import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";
import { blogCategories, iconOptions } from "./options";

export const treatment = defineType({
  name: "treatment",
  title: "Treatment",
  type: "document",
  icon: ActivityIcon,
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "details", title: "Page details" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Page address",
      description: "Click Generate. This becomes /treatments/…",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "icon", type: "string", group: "main", options: { list: iconOptions } }),
    defineField({ name: "summary", title: "One-line summary", type: "text", rows: 2, group: "main", validation: (r) => r.required().max(180) }),
    defineField({ name: "image", title: "Photo", type: "photo", group: "main" }),
    defineField({ name: "featured", title: "Show on home page", type: "boolean", group: "main", initialValue: true }),
    defineField({ name: "order", title: "Position in lists", description: "Smaller numbers come first.", type: "number", group: "main", initialValue: 10 }),

    defineField({ name: "body", title: "About this treatment", type: "richText", group: "details" }),
    defineField({ name: "duration", title: "Time per visit", type: "string", group: "details", description: "e.g. \"45–60 minutes\"" }),
    defineField({ name: "visits", title: "Number of visits", type: "string", group: "details", description: "e.g. \"1–2 visits\"" }),
    defineField({ name: "steps", title: "How it is done", type: "array", group: "details", of: [defineArrayMember({ type: "step" })] }),
    defineField({ name: "aftercare", title: "Aftercare tips", type: "array", group: "details", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "faqs", title: "Questions", type: "array", group: "details", of: [defineArrayMember({ type: "qa" })] }),

    defineField({ name: "seo", title: "Google preview", type: "seo", group: "seo" }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "summary", media: "image" } },
});

export const doctor = defineType({
  name: "doctor",
  title: "Doctor",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "photo", type: "photo" }),
    defineField({ name: "qualifications", title: "Degrees", type: "string", description: "e.g. \"BDS, MDS (Periodontology)\"" }),
    defineField({ name: "role", title: "Speciality / role", type: "string" }),
    defineField({ name: "experienceYears", title: "Years of experience", type: "number", validation: (r) => r.min(0).integer() }),
    defineField({ name: "registration", title: "Dental council registration no.", type: "string" }),
    defineField({ name: "bio", title: "About the doctor", type: "richText" }),
    defineField({ name: "highlights", title: "Key points", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "order", title: "Position", type: "number", initialValue: 1 }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog post",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "main", title: "Post", default: true },
    { name: "text", title: "Article" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required().max(110) }),
    defineField({
      name: "slug",
      title: "Page address",
      description: "Click Generate. This becomes /blog/…",
      type: "slug",
      group: "main",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      description: "Shown on the blog list and in Google. One or two sentences.",
      type: "text",
      rows: 3,
      group: "main",
      validation: (r) => r.required().max(220),
    }),
    defineField({ name: "cover", title: "Cover photo", type: "photo", group: "main" }),
    defineField({ name: "category", type: "string", group: "main", options: { list: blogCategories }, initialValue: "Oral health", validation: (r) => r.required() }),
    defineField({ name: "publishedAt", title: "Date", type: "datetime", group: "main", initialValue: () => new Date().toISOString(), validation: (r) => r.required() }),
    defineField({ name: "author", title: "Written by", description: "Optional. Leave empty to show the clinic's name.", type: "reference", to: [{ type: "doctor" }], group: "main" }),
    defineField({ name: "featured", title: "Show first on the blog page", type: "boolean", group: "main", initialValue: false }),
    defineField({
      name: "treatment",
      title: "Related treatment",
      description: "Adds a \"Book for this treatment\" button at the end of the article.",
      type: "reference",
      to: [{ type: "treatment" }],
      group: "main",
    }),
    defineField({ name: "body", title: "Article", type: "articleBody", group: "text" }),
    defineField({ name: "seo", title: "Google preview", type: "seo", group: "seo" }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", subtitle: "category", media: "cover" },
  },
});

export const diaryCase = defineType({
  name: "diaryCase",
  title: "Magazine story (patient diary)",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "main", title: "Story", default: true },
    { name: "photos", title: "Photos" },
    { name: "diary", title: "Diary" },
  ],
  fields: [
    defineField({
      name: "consent",
      title: "Patient has given written permission",
      description: "Tick this only after the patient agrees to share their photos and words. Stories without the tick are never shown on the website.",
      type: "boolean",
      group: "main",
      initialValue: false,
      validation: (r) => r.required().custom((v) => (v ? true : "Tick this only after the patient agrees")),
    }),
    defineField({ name: "title", title: "Story title", description: "e.g. \"The smile I stopped hiding\"", type: "string", group: "main", validation: (r) => r.required().max(70) }),
    defineField({ name: "patient", title: "Patient (initials or first name)", description: "Shorten the name for privacy, e.g. R. S.", type: "string", group: "main" }),
    defineField({ name: "patientMeta", title: "Age and city", description: "e.g. 38 · Bhopal", type: "string", group: "main" }),
    defineField({ name: "treatment", title: "Related treatment", description: "Adds a \"Book this treatment\" link on the last page of the story.", type: "reference", to: [{ type: "treatment" }], group: "main" }),
    defineField({ name: "treatmentLabel", title: "Treatment name on the page", description: "Shown on the page. If empty, the related treatment's name is used.", type: "string", group: "main" }),
    defineField({ name: "duration", title: "How long it took", description: "e.g. 1 visit · about 45 minutes", type: "string", group: "main" }),
    defineField({ name: "pullQuote", title: "Highlight quote (optional)", description: "One line from the diary, shown large.", type: "string", group: "main" }),
    defineField({ name: "order", title: "Position in the magazine", description: "Smaller numbers come first.", type: "number", group: "main", initialValue: 10 }),

    defineField({ name: "beforeImage", title: "Before photo", type: "photo", group: "photos", validation: (r) => r.required() }),
    defineField({ name: "beforeCaption", title: "Before caption", description: "Handwritten note under the photo, e.g. Pre-treatment", type: "string", group: "photos" }),
    defineField({ name: "afterImage", title: "After photo", type: "photo", group: "photos", validation: (r) => r.required() }),
    defineField({ name: "afterCaption", title: "After caption", description: "e.g. Post-treatment", type: "string", group: "photos" }),

    defineField({ name: "beforeLabel", title: "First diary page: heading", description: "e.g. Day 1", type: "string", group: "diary" }),
    defineField({ name: "beforeEntry", title: "First diary page: the patient's words, before treatment", type: "text", rows: 8, group: "diary" }),
    defineField({ name: "afterLabel", title: "Second diary page: heading", description: "e.g. Day 14", type: "string", group: "diary" }),
    defineField({ name: "afterEntry", title: "Second diary page: the patient's words, after treatment", type: "text", rows: 8, group: "diary" }),
    defineField({ name: "doctorNote", title: "Note from the clinic (optional)", type: "text", rows: 3, group: "diary" }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "patient", media: "afterImage" } },
});

export const instrumentArt = [
  { title: "Intraoral scanner", value: "scanner" },
  { title: "Digital X-ray", value: "xray" },
  { title: "Root canal motor & apex locator", value: "rootcanal" },
  { title: "Dental chair", value: "chair" },
  { title: "Implant equipment", value: "implant" },
  { title: "Dental lab network", value: "lab" },
  { title: "Detection dye", value: "dye" },
  { title: "Biopsy / microscope slide", value: "biopsy" },
  { title: "Tooth polisher", value: "polisher" },
  { title: "Autoclave & UV chamber", value: "sterilizer" },
  { title: "Dental laser", value: "laser" },
];

export const instrument = defineType({
  name: "instrument",
  title: "Instrument / facility",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "main", title: "Facility", default: true },
    { name: "visual", title: "Photo or drawing" },
  ],
  fields: [
    defineField({ name: "title", type: "string", group: "main", validation: (r) => r.required().max(60) }),
    defineField({ name: "slug", title: "Short name (address)", description: "Click Generate.", type: "slug", group: "main", options: { source: "title", maxLength: 50 }, validation: (r) => r.required() }),
    defineField({ name: "brochureLine", title: "Line in the facilities list", description: "How it reads in the list at the top of the Facilities page, e.g. \"Digital (IOPA & OPG) X-ray with minimal radiation exposure\".", type: "string", group: "main" }),
    defineField({ name: "tag", title: "Small label", description: "e.g. Crowns & bridges", type: "string", group: "main" }),
    defineField({ name: "summary", title: "One-line explanation", type: "text", rows: 2, group: "main", validation: (r) => r.required().max(200) }),
    defineField({ name: "detail", title: "How it works", type: "text", rows: 5, group: "main" }),
    defineField({ name: "benefit", title: "What it means for the patient", type: "text", rows: 3, group: "main" }),
    defineField({ name: "linkToSafety", title: "Add a link to Patient safety", type: "boolean", group: "main", initialValue: false }),
    defineField({ name: "order", title: "Position in the list", description: "Smaller numbers come first.", type: "number", group: "main", initialValue: 10 }),
    defineField({ name: "photo", title: "Photo (optional)", description: "If there is no photo, the drawing below is shown.", type: "photo", group: "visual" }),
    defineField({ name: "video", title: "Short video (optional)", description: "Plays silently instead of the photo.", type: "videoClip", group: "visual" }),
    defineField({ name: "art", title: "Drawing", type: "string", group: "visual", options: { list: instrumentArt } }),
  ],
  orderings: [{ title: "Position", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "tag", media: "photo" } },
});
