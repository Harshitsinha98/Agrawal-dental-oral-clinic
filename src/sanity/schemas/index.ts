import { objectTypes } from "./objects";
import { settings } from "./settings";
import { homepage } from "./homepage";
import { aboutPage, blogPage, chatbot, facilitiesPage, faqs, gallery, magazinePage, reviews } from "./pages";
import { blogPost, diaryCase, doctor, instrument, treatment } from "./collections";

/** Documents that exist exactly once. The Studio hides "create" and "delete" for these. */
export const singletonTypes = ["settings", "homepage", "aboutPage", "gallery", "reviews", "faqs", "blogPage", "magazinePage", "facilitiesPage", "chatbot"] as const;

export const schemaTypes = [...objectTypes, settings, homepage, aboutPage, blogPage, gallery, reviews, faqs, treatment, doctor, blogPost, magazinePage, diaryCase, facilitiesPage, instrument, chatbot];
