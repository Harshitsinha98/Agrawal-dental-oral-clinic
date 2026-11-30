import { CommentIcon } from "@sanity/icons/Comment";
import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { ImagesIcon } from "@sanity/icons/Images";
import { InfoOutlineIcon } from "@sanity/icons/InfoOutline";
import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType } from "sanity";
import { galleryCategories } from "./options";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  icon: InfoOutlineIcon,
  fields: [
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Main photo", type: "photo" }),
    defineField({ name: "body", title: "About the clinic", type: "richText" }),
    defineField({
      name: "highlights",
      title: "Highlights",
      description: "Short points shown as cards, e.g. \"Same-day emergency care\".",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "highlight",
          fields: [
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", type: "text", rows: 2 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "milestones",
      title: "Our journey (timeline)",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "milestone",
          fields: [
            defineField({ name: "year", title: "Year or label", type: "string", description: "e.g. 2007, or \"Today\"", validation: (r) => r.required().max(10) }),
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "year" } },
        }),
      ],
    }),
    defineField({ name: "doctorsHeading", title: "Heading above the doctors", type: "string" }),
    defineField({ name: "journeyHeading", title: "Heading above the timeline", type: "string" }),
    defineField({ name: "ctaHeading", title: "Booking box at the bottom: heading", type: "string" }),
    defineField({ name: "ctaText", title: "Booking box at the bottom: text", type: "text", rows: 2 }),
    defineField({ name: "seo", title: "Google preview", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  icon: ImagesIcon,
  fields: [
    defineField({ name: "heading", type: "string", initialValue: "Gallery" }),
    defineField({ name: "intro", type: "text", rows: 2 }),
    defineField({
      name: "photos",
      title: "Photos",
      description: "Drag several photos here at once. Drag a row to change its position.",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "What is in the photo?", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
            defineField({ name: "category", title: "Category", type: "string", options: { list: galleryCategories, layout: "radio" }, initialValue: "clinic" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "beforeAfter",
      title: "Before / after",
      description: "Only add patient photos with the patient's written permission.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "beforeAfterPair",
          fields: [
            defineField({ name: "title", title: "Title", type: "string", description: "e.g. \"Front tooth crown\"", validation: (r) => r.required() }),
            defineField({ name: "before", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
            defineField({ name: "after", type: "image", options: { hotspot: true }, validation: (r) => r.required() }),
            defineField({ name: "consent", title: "Patient has given permission", type: "boolean", validation: (r) => r.required().custom((v) => (v ? true : "Tick this only after the patient agrees")) }),
          ],
          preview: { select: { title: "title", media: "after" } },
        }),
      ],
    }),
    defineField({ name: "seo", title: "Google preview", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Gallery" }) },
});

export const reviews = defineType({
  name: "reviews",
  title: "Patient reviews",
  type: "document",
  icon: CommentIcon,
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 2 }),
    defineField({
      name: "items",
      title: "Reviews",
      description: "Copy real reviews from Google. Drag to change the order.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "review",
          fields: [
            defineField({ name: "name", title: "Patient name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "text", title: "Review", type: "text", rows: 5, validation: (r) => r.required() }),
            defineField({ name: "rating", type: "number", initialValue: 5, options: { list: [5, 4, 3, 2, 1] }, validation: (r) => r.required() }),
            defineField({ name: "treatment", title: "Treatment (optional)", type: "string" }),
            defineField({ name: "when", title: "When (optional)", type: "string", description: "e.g. \"March 2026\"" }),
          ],
          preview: { select: { title: "name", subtitle: "text" } },
        }),
      ],
    }),
    defineField({ name: "seo", title: "Google preview", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Patient reviews" }) },
});

export const faqs = defineType({
  name: "faqs",
  title: "Questions (FAQ)",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "items", title: "Questions", type: "array", of: [defineArrayMember({ type: "qa" })] }),
  ],
  preview: { prepare: () => ({ title: "Questions (FAQ)" }) },
});

export const blogPage = defineType({
  name: "blogPage",
  title: "Blog page",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({ name: "heading", type: "string", validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Banner photo", description: "Faint photo behind the heading.", type: "photo" }),
    defineField({ name: "seo", title: "Google preview", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Blog page" }) },
});

export const magazinePage = defineType({
  name: "magazinePage",
  title: "Magazine",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "cover", title: "Cover & menu", default: true },
    { name: "inside", title: "Inside pages" },
    { name: "back", title: "Back cover" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "navLabel", title: "Name in the menu", description: "The word shown in the top menu and footer, e.g. Muskaan.", type: "string", group: "cover", validation: (r) => r.required().max(18) }),
    defineField({ name: "title", title: "Magazine name (on the cover)", type: "string", group: "cover", validation: (r) => r.required() }),
    defineField({ name: "subtitle", title: "Line under the name", type: "string", group: "cover" }),
    defineField({ name: "issue", title: "Issue line", description: "e.g. Issue 01 · Winter 2026", type: "string", group: "cover" }),
    defineField({ name: "coverImage", title: "Cover photo", type: "photo", group: "cover" }),
    defineField({ name: "coverLine", title: "Line at the bottom of the cover", type: "string", group: "cover" }),
    defineField({ name: "hint", title: "Small hint above the book", description: "e.g. Scroll to turn the pages", type: "string", group: "cover" }),
    defineField({ name: "contentsHeading", title: "Contents page heading", type: "string", group: "inside" }),
    defineField({ name: "editorHeading", title: "Editor's note heading", type: "string", group: "inside" }),
    defineField({ name: "editorNote", title: "Editor's note", type: "text", rows: 8, group: "inside" }),
    defineField({ name: "editorSignature", title: "Signed by", type: "string", group: "inside" }),
    defineField({ name: "backHeading", title: "Heading", type: "string", group: "back" }),
    defineField({ name: "backText", title: "Text", type: "text", rows: 3, group: "back" }),
    defineField({ name: "backButton", title: "Button text", type: "string", group: "back" }),
    defineField({ name: "disclaimer", title: "Small print", type: "text", rows: 2, group: "back" }),
    defineField({ name: "seo", title: "Google preview", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Magazine (cover & texts)" }) },
});
