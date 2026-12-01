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

const points = (name: string, title: string, group: string, description?: string) =>
  defineField({ name, title, description, type: "array", group, of: [defineArrayMember({ type: "iconPoint" })] });

export const facilitiesPage = defineType({
  name: "facilitiesPage",
  title: "Facilities",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "page", title: "Top of the page", default: true },
    { name: "treatments", title: "Treatments tab" },
    { name: "instruments", title: "Instruments tab" },
    { name: "safety", title: "Patient safety tab" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "navLabel", title: "Name in the menu", type: "string", group: "page", initialValue: "Facilities", validation: (r) => r.required().max(18) }),
    defineField({ name: "heading", type: "string", group: "page", validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3, group: "page" }),
    defineField({ name: "image", title: "Banner photo", type: "photo", group: "page" }),
    defineField({ name: "glanceHeading", title: "Facilities list: heading", description: "The list below it comes from Instruments / facilities.", type: "string", group: "page" }),
    defineField({ name: "glanceIntro", title: "Facilities list: text", type: "text", rows: 2, group: "page" }),
    defineField({ name: "tabTreatmentsLabel", title: "Button 1: name", type: "string", group: "page" }),
    defineField({ name: "tabTreatmentsText", title: "Button 1: small text", type: "string", group: "page" }),
    defineField({ name: "tabInstrumentsLabel", title: "Button 2: name", type: "string", group: "page" }),
    defineField({ name: "tabInstrumentsText", title: "Button 2: small text", type: "string", group: "page" }),
    defineField({ name: "tabSafetyLabel", title: "Button 3: name", type: "string", group: "page" }),
    defineField({ name: "tabSafetyText", title: "Button 3: small text", type: "string", group: "page" }),

    defineField({ name: "treatmentsHeading", title: "Heading", type: "string", group: "treatments" }),
    defineField({ name: "treatmentsIntro", title: "Text", type: "text", rows: 2, group: "treatments" }),
    defineField({ name: "specialCareHeading", title: "Special care box: heading", type: "string", group: "treatments" }),
    defineField({ name: "specialCareText", title: "Special care box: text", type: "text", rows: 3, group: "treatments" }),

    defineField({ name: "instrumentsHeading", title: "Heading", type: "string", group: "instruments" }),
    defineField({ name: "instrumentsIntro", title: "Text", description: "The instruments themselves are in Instruments / facilities.", type: "text", rows: 2, group: "instruments" }),

    defineField({ name: "safetyHeading", title: "Heading", type: "string", group: "safety" }),
    defineField({ name: "safetyIntro", title: "Text", type: "text", rows: 3, group: "safety" }),
    points("safetyBadges", "Three highlights under the heading", "safety"),
    defineField({ name: "journeyHeading", title: "Instrument journey: heading", type: "string", group: "safety" }),
    defineField({ name: "journeyIntro", title: "Instrument journey: text", type: "text", rows: 2, group: "safety" }),
    defineField({ name: "journey", title: "Instrument journey: steps in order", type: "array", group: "safety", of: [defineArrayMember({ type: "step" })] }),
    defineField({ name: "careHeading", title: "Your health: heading", type: "string", group: "safety" }),
    defineField({ name: "careIntro", title: "Your health: text", type: "text", rows: 3, group: "safety" }),
    points("conditions", "Your health: conditions", "safety", "Each one is a button; tapping it shows the text."),
    defineField({ name: "radiationHeading", title: "X-ray safety: heading", type: "string", group: "safety" }),
    defineField({ name: "radiationText", title: "X-ray safety: text", type: "text", rows: 3, group: "safety" }),
    defineField({ name: "radiationPoints", title: "X-ray safety: points", type: "array", group: "safety", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "promisesHeading", title: "Things you can see: heading", type: "string", group: "safety" }),
    defineField({ name: "promisesIntro", title: "Things you can see: text", type: "text", rows: 2, group: "safety" }),
    points("promises", "Things you can see: points", "safety"),
    defineField({ name: "ctaHeading", title: "Bottom box: heading", type: "string", group: "safety" }),
    defineField({ name: "ctaText", title: "Bottom box: text", type: "text", rows: 2, group: "safety" }),
    defineField({ name: "seo", title: "Google preview", type: "seo", group: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Facilities page" }) },
});

export const chatbot = defineType({
  name: "chatbot",
  title: "Chatbot",
  type: "document",
  icon: BookIcon,
  fields: [
    defineField({ name: "enabled", title: "Show the chatbot on the website", type: "boolean", initialValue: true }),
    defineField({ name: "name", title: "Bot name", type: "string", validation: (r) => r.max(30) }),
    defineField({ name: "subtitle", title: "Line under the name", type: "string" }),
    defineField({ name: "welcome", title: "First message", type: "text", rows: 3 }),
    defineField({ name: "placeholder", title: "Typing box hint", type: "string" }),
    defineField({ name: "suggestions", title: "Suggested questions", description: "Small buttons shown before the visitor types. Keep them short.", type: "array", of: [defineArrayMember({ type: "string" })], validation: (r) => r.max(6) }),
    defineField({ name: "disclaimer", title: "Small note under the box", type: "string" }),
    defineField({
      name: "extraKnowledge",
      title: "Extra things the bot should know",
      description: "Anything not already on the website: offers, fees you are happy to share, festival closures, parking, payment options. The bot also reads your treatments, doctors, timings, FAQs and facilities automatically.",
      type: "text",
      rows: 8,
    }),
    defineField({ name: "extraRules", title: "Extra rules for the bot", description: "For example: never quote prices, always ask the visitor to call for emergencies.", type: "text", rows: 4 }),
  ],
  preview: { prepare: () => ({ title: "Chatbot" }) },
});
