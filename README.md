# Agrawal Dental & Oral Care

Website for Agrawal Dental & Oral Care, New Minal Residency, A-13, Bhopal, with a Sanity CMS so the clinic can edit every text, photo and timing itself.

Next.js 16 · React 19 · Tailwind CSS v4 · Motion · Sanity (Studio at `/studio`)

```bash
npm install
cp .env.example .env.local   # works as is; the Sanity project ID is already filled in
npm run dev                  # http://localhost:3000, Studio at http://localhost:3000/studio
npm run build
```

## How content works

- All content comes from Sanity project `7sqg0qba`, dataset `production`.
- Until a document is published in Sanity, the site shows the starting content from `src/content/defaults.ts`, so it never renders empty.
- `npm run seed` copies that starting content into Sanity once, so the doctor opens the Studio to filled-in forms. It needs an Editor token (see below). It never overwrites existing documents unless you pass `--replace`. Use `npm run seed -- --dry` to print the documents without writing anything.
- Photos are uploaded in the Studio and served from Sanity's image CDN, cropped around the focus point the editor sets. Until a slot is filled in Sanity, the clinic's own photos bundled in `public/images/clinic/` (converted from `/images`) are shown, and patient videos come from `public/videos/`.
- **To bring Sanity up to date with the website:** `SANITY_API_WRITE_TOKEN=… npm run seed -- --sync`. Documents missing in Sanity are created, documents never edited in the Studio are updated, and documents the clinic has edited (for example the Gallery) are left alone. Run `npm run seed -- --sync --dry` first to see the plan.
- `npm run seed` uploads those bundled photos and videos to Sanity too. The dataset currently holds test content from setup (a placeholder "Dr. Agrawal", placeholder timings, two test photos in the gallery). To replace it with the real content in one go: `SANITY_API_WRITE_TOKEN=… npm run seed -- --replace`. This overwrites any edits made in the Studio.

| Studio section | Controls |
|---|---|
| Home page | Banner slides (heading, highlighted words, text, photo, button, badge), the numbers strip, a small video card, and the order / text / visibility of every section: three quick cards, "How can we help you today?", patient videos, why patients trust us, quick booking form, treatment tiles, doctors, clinic tour, awards, camps (with camp request form), link tiles, FAQ, timings |
| Clinic details, timings & WhatsApp | Name, logo, address, phones, **booking WhatsApp number**, weekly timings, notice bar, Google rating, social links, footer heading, banner photos of the inner pages |
| Treatments | One document per treatment page: summary, photo, steps, aftercare, FAQs, SEO |
| Doctors | Photo, degrees, speciality, experience, bio |
| Gallery & before/after | Photos with categories (drag to reorder), before/after pairs (only shown when "patient has given permission" is ticked) |
| Magazine stories (patient diaries) | One document per story in the "Muskaan" magazine: before and after photos, the patient's diary entries, a note from the clinic, a highlight quote, and a "patient has given written permission" tick. Stories without the tick never show |
| Magazine (cover & texts) | The magazine's name in the menu, the cover, contents heading, editor's note and back cover |
| Blog posts | One document per article: title, page address, summary, cover photo, category, date, author (optional), related treatment, and the article itself (headings, lists, quotes, photos) |
| Blog page | Heading, intro and banner photo of `/blog` |
| Patient reviews, Questions | As named |
| About page | Story, highlights, the "Our journey" timeline, and the headings / booking box on that page |

## Booking

`/book` is a form that opens WhatsApp with a ready message to the number in **Clinic details → Phone & WhatsApp**. Nothing is stored on the server. The form validates the mobile number, blocks past dates and days the clinic is closed, and pre-selects the treatment from `/book?treatment=<slug>`. Until a WhatsApp number is set, the page shows a "call the clinic" message instead of the form.

## Where things are

| Path | Purpose |
|---|---|
| `sanity.config.ts` | Studio setup, sidebar structure, singletons |
| `src/sanity/schemas/` | CMS fields |
| `src/sanity/queries.ts` | GROQ queries |
| `src/lib/content.ts` | Fetches content and falls back to the defaults |
| `src/content/defaults.ts` | Starting content (also used by the seed script) |
| `src/app/(site)/` | Website pages |
| `src/app/studio/` | Embedded Studio |
| `src/app/api/revalidate/` | Webhook that refreshes the site on publish |
| `src/components/ui/` | Buttons, icons, motion helpers, image component |
| `src/components/fx/` | Animated effects (aurora, word rotate, marquee, tilt card, timeline, text reveal, border beam), adapted from 21st.dev / Aceternity UI / Magic UI patterns and built on Motion |
| `src/app/(site)/blog/` | Blog list and article pages |
| `src/app/(site)/magazine/` and `src/components/magazine/` | The "Muskaan" magazine: a pinned book whose pages turn as you scroll |
| `public/brand/` | The clinic logo cut out from the clinic's artwork (dark and white versions, and one with the tagline) |
| `src/content/photos.ts` | The bundled clinic photo library with descriptions and blur placeholders |
| `.kiro/steering/ui-ux-pro-max/` | UI/UX Pro Max design skill (installed with `npx uipro-cli init --ai kiro`) |

## Setup checklist

1. **CORS:** sanity.io/manage → project → API → CORS origins → add `http://localhost:3000` and later the live domain, both with **Allow credentials**.
2. **Seed (optional, once):** API → Tokens → add an **Editor** token, then `SANITY_API_WRITE_TOKEN=… npm run seed`. Delete the token afterwards.
3. **Deploy** to Vercel (Pro plan for a commercial site) or Netlify. Environment variables: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `SANITY_REVALIDATE_SECRET`.
4. **Instant updates on publish:** sanity.io/manage → API → Webhooks → Create webhook
   - URL: `https://<domain>/api/revalidate`
   - Dataset: `production`, Trigger on: Create, Update, Delete
   - HTTP method: POST, Secret: same value as `SANITY_REVALIDATE_SECRET`

   Without the webhook, pages still refresh on their own every 10 minutes.
5. **Invite the doctor:** sanity.io/manage → Members → Invite, role Administrator. She logs in at `/studio` with Google or email + password.

## The magazine ("Muskaan")

`/magazine` is a book that stays in the middle of the screen while the visitor scrolls, and the scroll turns its pages: cover, contents, editor's note, then four pages per story (diary before, before photo, after photo, diary after), then the back cover. Phones show one page at a time. The Prev/Next buttons, the arrow keys and the contents page all turn pages too, and with "reduce motion" the pages are laid out one after another.

Everything is edited in Studio: **Magazine (cover & texts)** for the cover and fixed pages, **Magazine stories** to add, change or reorder stories. Menu name: Magazine → Name in the menu.

**The five starter stories use the clinic's own before/after photos with sample diary text.** Replace each with the patient's real words, and tick "Patient has given written permission", before the site goes live. Once any story exists in Sanity the samples never show again.

## Still to confirm with the clinic

Search for `CONFIRM` in `src/content/defaults.ts`. Doctors, degrees, phone numbers, email, address and timings come from the clinic's signboard and "Know your doctor" brochure.

- Which number takes **WhatsApp bookings** (9424619777 is used for now)
- Dental council registration numbers
- The sterilisation steps shown on the home page
- Patient permission for the video reviews and for every before/after photo in the magazine, and their real diary words in place of the sample text
- Whether each before/after pair in the magazine really is one patient (the implants pair was matched by eye)
- Logo file (a typeset wordmark with a red tooth mark is used until then)
- Final domain for `NEXT_PUBLIC_SITE_URL`

## Facilities page

"Facilities" in the menu opens a dropdown with three pages: Treatments (`/treatments`), Instruments (`/facilities/instruments`, e.g. `/facilities/instruments#dental-laser` opens one) and Patient safety (`/facilities/patient-safety`). `/facilities` itself is the overview. Old links like `/facilities#safety` forward to the new pages. The dropdown names and small lines come from Studio → Facilities page (Button 1/2/3).

- **Studio → Instruments / facilities**: one document per instrument (title, short and long text, benefit, photo or video, animated drawing). The "At a glance" list comes from each instrument's brochure line.
- **Studio → Facilities page**: headings, tab names, special-care box, and the whole Patient safety tab (badges, instrument journey, health conditions, X-ray points, "things you can see").
- Treatments tab reuses the existing treatments.
- The mobile bottom bar has Call, WhatsApp, Directions (uses the Google Maps link in Settings) and Book.

To confirm with the clinic before relying on them: single-use items, disinfected surfaces, "pouch opened in front of you", and the special-care wording for pregnancy, diabetes, kidney and liver conditions.

## AI chatbot

A floating "Ask us" chat on every page, answered by Groq (`openai/gpt-oss-120b`, falling back to `gpt-oss-20b`).

- Set `GROQ_API_KEY` in the hosting environment (Vercel → Settings → Environment Variables) and redeploy. Without it the chat button is hidden. The key stays on the server (`/api/chat`).
- The bot reads the clinic's own content from Sanity (settings and timings, doctors, treatments, FAQs, instruments, patient safety), so it stays current after every publish (cached for 5 minutes).
- **Studio → Chatbot**: switch it on or off, change the name, first message and suggested questions, and add "extra things the bot should know" and "extra rules".
- Limits: 8 messages a minute per visitor and 700 a day in total (`CHAT_DAILY_LIMIT`), to stay inside Groq's free quota. These counters live in server memory, so they reset on a cold start.
- The bot gives general information only, does not diagnose, and sends emergencies to a phone call.
