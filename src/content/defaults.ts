/**
 * Starting content. The website shows this until the same document is published
 * in Sanity, and `npm run seed` copies it (photos included) into Sanity so the doctors
 * start from filled-in forms instead of empty ones.
 *
 * Facts come from the clinic's own signboard and "Know your doctor" brochure (photos in
 * /images) and its Google Business Profile (4.7 rating, 180 reviews). Anything marked
 * CONFIRM still needs checking with the clinic.
 */

import type { Chatbot, AboutPage, BlogPage, BlogPost, Doctor, Facilities, Faqs, Gallery, Homepage, Instrument, MagazineCase, MagazinePage, Reviews, Settings, Treatment } from "@/lib/types";
import type { PortableTextBlock } from "next-sanity";
import { photo, photos } from "./photos";

let k = 0;
const key = () => `d${(++k).toString(36)}`;

/** Plain paragraphs → Portable Text, so defaults render with the same component as Sanity content. */
export function blocks(...paragraphs: string[]): PortableTextBlock[] {
  return paragraphs.map((text) => ({
    _type: "block",
    _key: key(),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key(), text, marks: [] }],
  }));
}

const morning = { from: "10:00", to: "13:00" };
const evening = { from: "17:00", to: "21:00" };

export const defaultSettings: Settings = {
  clinicName: "Agrawal Dental & Oral Care",
  shortName: "Agrawal Dental",
  logo: { local: { src: "/brand/agrawal-dental-logo.png", width: 1984, height: 739 } },
  logoLight: { local: { src: "/brand/agrawal-dental-logo-light.png", width: 1984, height: 739 } },
  tagline: "Specialist gum, implant and oral medicine care in Bhopal, from two MDS doctors trained at KGMC Lucknow.",
  address: "A-13, New Minal Residency, Gate No. 3 Main Road, Ayodhya Bypass Road, Bhopal, Madhya Pradesh 462023",
  landmark: "Near Gate No. 3, New Minal Residency",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Agrawal+Dental+%26+Oral+Care+New+Minal+Residency+Bhopal",
  notice: { enabled: false, text: null },
  phone: "9424619777", // from the signboard and brochure
  otherPhones: ["07552682870", "7869935125"],
  whatsapp: "9424619777", // CONFIRM: which number takes WhatsApp bookings
  email: "dna7kgmc@gmail.com",
  // From the brochure: mornings 10 am – 1 pm every day, evenings 5 – 9 pm, Sunday evening closed.
  hours: [
    ...(["mon", "tue", "wed", "thu", "fri", "sat"] as const).map((day) => ({ _key: key(), day, closed: false, sessions: [morning, evening] })),
    { _key: key(), day: "sun" as const, closed: false, sessions: [morning] },
  ],
  hoursNote: "In pain? Call before you come and we'll fit you in.",
  googleRating: 4.7,
  googleReviewCount: 180,
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Agrawal+Dental+%26+Oral+Care+New+Minal+Residency+Bhopal",
  instagram: "https://www.instagram.com/agrawal_dental_and_oral_care",
  facebook: "https://www.facebook.com/dentalgumsandulcerspecialist/",
  youtube: "https://youtube.com/@agrawaldentaloralcareadoc",
  footerHeading: "Specialist care for every smile in the family.",
  footerHighlight: "smile",
  pageImages: {
    treatments: photo("treatment-hall"),
    gallery: photo("corridor-awards-wall"),
    reviews: photo("dr-kavita-child-patient"),
    contact: photo("clinic-exterior-night"),
    book: photo("reception-lounge"),
  },
  seo: {
    title: "Agrawal Dental & Oral Care | Implant, Gum & Oral Medicine Specialists, Bhopal",
    description: "Dr. Neeraj Agrawal (MDS, periodontist & implantologist) and Dr. Kavita Agrawal (MDS, oral medicine) at New Minal Residency, Bhopal. Implants, gum treatment, laser dentistry and more.",
  },
};

const treatmentList: Treatment[] = [
  {
    title: "Dental Implants",
    slug: "dental-implants",
    image: photo("dr-neeraj-procedure"),
    icon: "implant",
    summary: "A fixed replacement for a missing tooth. A small titanium post takes the place of the root, and a crown goes on top.",
    featured: true,
    order: 1,
    body: blocks(
      "An implant is a small titanium post placed in the jawbone where a tooth is missing. Over a few months the bone grows around it and holds it firmly, the way it held the natural root. A crown is then fixed on top, so the new tooth looks and works like the others.",
      "Unlike a bridge, the teeth on either side are not cut down. Unlike a denture, nothing comes out at night. Implants can also hold a full set of teeth in place for people who find their dentures loose.",
      "Before planning an implant we check your gums and the amount of bone with an X-ray, and ask about health conditions such as diabetes and about smoking, because these affect healing.",
    ),
    duration: "About 1 hour to place the implant",
    visits: "3–4 visits over 3–6 months",
    steps: [
      { _key: key(), title: "Check-up and X-ray", text: "We look at the gap, your gums and the bone, and explain the plan and cost before anything starts." },
      { _key: key(), title: "Placing the implant", text: "Done under local anaesthesia. Most people compare it to having a tooth taken out." },
      { _key: key(), title: "Healing", text: "The bone bonds with the implant over roughly 3 months. A temporary tooth can be given if the gap shows." },
      { _key: key(), title: "Fixing the crown", text: "A crown matched to your other teeth is fixed on the implant." },
    ],
    aftercare: [
      "Eat soft food and chew on the other side for the first few days.",
      "Avoid smoking. It is the most common reason implants fail to heal.",
      "Brush and clean around the implant like a natural tooth.",
      "Come for check-ups so we can keep an eye on the gum around it.",
    ],
    faqs: [
      { _key: key(), question: "Is getting an implant painful?", answer: "The area is numbed, so you feel pressure but not pain during the procedure. Mild soreness for two or three days afterwards is normal and settles with the medicines we prescribe." },
      { _key: key(), question: "Can I get an implant if I have diabetes?", answer: "Often yes, if the sugar is well controlled. We'll ask for a recent report and plan around it." },
    ],
  },
  {
    title: "Gum Treatment (Pyorrhea)",
    slug: "gum-treatment",
    image: photo("procedure-with-assistant"),
    icon: "gums",
    summary: "For bleeding or swollen gums, bad breath and loose teeth. Deep cleaning and flap surgery by a periodontist can save teeth.",
    featured: true,
    order: 2,
    body: blocks(
      "Gums that bleed when you brush, look red or swollen, or have started to pull back from the teeth are usually a sign of gum disease. It starts with plaque and tartar along the gum line. Left alone, it slowly destroys the bone that holds the teeth, which is why teeth become loose.",
      "Early gum disease (gingivitis) clears up with a professional cleaning and better brushing. When the bone is already affected (periodontitis), we clean below the gum line, and in some cases do minor gum surgery to reach deep pockets.",
      "Gum health also matters for implants, crowns and bridges. Any of these lasts longer on healthy gums.",
      "Dr. Neeraj Agrawal is a periodontist (MDS, Periodontology & Implantology) and has headed the periodontology department at a dental college in Bhopal. Gum surgery, including flap surgery for advanced pyorrhea, is his speciality.",
    ),
    duration: "45–60 minutes per session",
    visits: "1–4 sessions, then regular maintenance",
    steps: [
      { _key: key(), title: "Gum check", text: "We measure the space between gum and tooth at several points and take X-rays to see the bone." },
      { _key: key(), title: "Deep cleaning", text: "Tartar is removed from above and below the gum line, usually under local anaesthesia." },
      { _key: key(), title: "Review", text: "After 4–6 weeks we measure again to see how the gums have healed." },
      { _key: key(), title: "Maintenance", text: "A cleaning every 3–6 months keeps the problem from coming back." },
    ],
    aftercare: [
      "Some sensitivity to cold for a week or two is common after deep cleaning.",
      "Keep brushing gently twice a day, even if the gums bleed at first.",
      "Clean between the teeth with floss or an interdental brush as shown.",
    ],
    faqs: [
      { _key: key(), question: "My gums bleed when I brush. Should I stop brushing there?", answer: "No. Bleeding means the gums are inflamed, and stopping makes it worse. Keep brushing gently and get your gums checked." },
      { _key: key(), question: "Can loose teeth be saved?", answer: "Often, if treatment starts before too much bone is lost. The X-ray tells us how much support is left." },
    ],
  },
  {
    title: "Root Canal Treatment",
    slug: "root-canal-treatment",
    image: photo("dr-neeraj-treatment"),
    icon: "rootCanal",
    summary: "Saves a tooth with deep decay or infection, and stops the pain, instead of taking the tooth out.",
    featured: true,
    order: 5,
    body: blocks(
      "Inside every tooth is soft tissue with nerves and blood vessels, called the pulp. Deep decay, a crack or an old large filling can let bacteria reach it. The result is often throbbing pain, pain at night, long sensitivity to hot food, or a swelling near the tooth.",
      "In a root canal treatment the infected pulp is removed, the canals are cleaned and shaped, and then sealed. The tooth stays in your mouth and keeps working.",
      "A tooth that has had a root canal, especially a back tooth, becomes more brittle, so we usually advise a crown on it.",
    ),
    duration: "45–90 minutes per visit",
    visits: "1–3 visits",
    steps: [
      { _key: key(), title: "X-ray and numbing", text: "We confirm the problem on an X-ray and numb the tooth completely." },
      { _key: key(), title: "Cleaning the canals", text: "The infected pulp is removed and the canals are cleaned and disinfected." },
      { _key: key(), title: "Sealing", text: "The canals are filled and sealed so bacteria cannot get back in." },
      { _key: key(), title: "Crown", text: "A crown protects the tooth from breaking when you chew." },
    ],
    aftercare: [
      "Don't chew hard food on the tooth until the final filling or crown is done.",
      "Mild tenderness for a few days is normal.",
      "Call us if swelling increases or the pain gets worse instead of better.",
    ],
    faqs: [
      { _key: key(), question: "Does a root canal hurt?", answer: "With the tooth numbed, most people say it feels like getting a filling. The treatment removes the cause of the pain, so it usually feels better afterwards, not worse." },
      { _key: key(), question: "Isn't it simpler to remove the tooth?", answer: "Removing it is quicker, but the gap then needs a bridge or an implant to stop the other teeth from shifting. Keeping your own tooth is usually the better choice." },
    ],
  },
  {
    title: "Crowns & Bridges",
    slug: "crowns-and-bridges",
    image: photo("operatory-chair"),
    icon: "crown",
    summary: "A crown covers and protects a weak or broken tooth. A bridge replaces a missing tooth using the teeth next to it.",
    featured: true,
    order: 6,
    body: blocks(
      "A crown, or cap, fits over the whole tooth. It is used after a root canal, on a tooth that is cracked or heavily filled, or to improve the shape and colour of a front tooth.",
      "A bridge replaces one or more missing teeth. The teeth on either side of the gap get crowns, and the new tooth is joined between them, all in one piece that is cemented in place.",
      "We'll talk you through the materials, such as metal-ceramic, zirconia or all-ceramic, and how they differ in look, strength and cost.",
    ),
    duration: "45–60 minutes per visit",
    visits: "2–3 visits",
    steps: [
      { _key: key(), title: "Preparing the tooth", text: "The tooth is shaped under local anaesthesia so the crown fits over it." },
      { _key: key(), title: "Measurement", text: "An impression is taken and the shade is matched to your teeth." },
      { _key: key(), title: "Temporary cap", text: "You wear a temporary crown while the final one is made." },
      { _key: key(), title: "Fitting", text: "We check the bite and fix the final crown or bridge." },
    ],
    aftercare: [
      "Avoid sticky food on the temporary crown.",
      "Clean under a bridge with floss threaders or a water flosser.",
    ],
    faqs: [
      { _key: key(), question: "How long does a crown last?", answer: "Many last 10 years or more. Gum health, grinding and how well the area is cleaned make the biggest difference." },
    ],
  },
  {
    title: "Dentures",
    slug: "dentures",
    image: photo("treatment-hall-patient"),
    icon: "denture",
    summary: "Full or partial removable teeth, made to fit comfortably. Can also be held in place with implants.",
    featured: true,
    order: 7,
    body: blocks(
      "Dentures replace missing teeth with a removable set. A complete denture replaces all the teeth in a jaw. A partial denture fills the gaps between your remaining teeth.",
      "A denture that fits well makes chewing and speaking easier and supports the cheeks and lips. If an old denture has become loose, it can often be relined. Two implants in the lower jaw can also make a denture far more stable.",
    ),
    duration: "30–45 minutes per visit",
    visits: "4–5 visits",
    steps: [
      { _key: key(), title: "Impressions", text: "We take measurements of both jaws." },
      { _key: key(), title: "Bite record", text: "We record how your jaws meet and choose the tooth shade and shape." },
      { _key: key(), title: "Trial", text: "You try the teeth set in wax, so changes can be made before the final denture." },
      { _key: key(), title: "Fitting and adjustment", text: "The denture is fitted, then adjusted over the next few days if any spot is sore." },
    ],
    aftercare: [
      "Take the denture out at night and keep it in water.",
      "Clean it every day with a soft brush. Don't use hot water, it can warp the denture.",
      "Come back if any area becomes sore. Small adjustments are normal.",
    ],
    faqs: [
      { _key: key(), question: "How long does it take to get used to a new denture?", answer: "Usually a few weeks. Speaking clearly comes first, and chewing harder food takes a little longer." },
    ],
  },
  {
    title: "Children's Dentistry",
    slug: "childrens-dentistry",
    image: photo("dr-kavita-child-patient"),
    icon: "child",
    summary: "Gentle check-ups, fillings and preventive care for milk teeth and growing smiles.",
    featured: true,
    order: 8,
    body: blocks(
      "A child's first dental visit should be around the first birthday, or when the first tooth comes in. Early visits are short and relaxed, so the clinic becomes a familiar place before any treatment is needed.",
      "We check for decay, apply fluoride and pit-and-fissure sealants to protect the chewing surfaces, treat decay in milk teeth, and keep an eye on how the adult teeth are coming in. We also talk to parents about thumb-sucking, bottle feeding at night and brushing.",
    ),
    duration: "15–30 minutes",
    visits: "A check-up every 6 months",
    steps: [
      { _key: key(), title: "Getting comfortable", text: "We show the chair and instruments first, and go at the child's pace." },
      { _key: key(), title: "Check-up", text: "We look at every tooth and the bite, and take an X-ray only if needed." },
      { _key: key(), title: "Protection", text: "Fluoride and sealants help prevent cavities." },
      { _key: key(), title: "Treatment if needed", text: "Fillings or other care for milk teeth, explained to the parent first." },
    ],
    faqs: [
      { _key: key(), question: "Milk teeth will fall out anyway. Why treat them?", answer: "They hold space for the adult teeth and help children chew and speak. A decayed milk tooth can cause pain and infection that can affect the adult tooth underneath." },
      { _key: key(), question: "When should my child start brushing with toothpaste?", answer: "From the first tooth, with a smear of fluoride toothpaste the size of a grain of rice. From age 3, a pea-sized amount." },
    ],
  },
  {
    title: "Scaling & Cleaning",
    slug: "scaling-and-cleaning",
    image: photo("procedure-examination"),
    icon: "cleaning",
    summary: "Removes tartar and stains that brushing can't, keeps gums healthy and breath fresh.",
    featured: false,
    order: 9,
    body: blocks(
      "Even with good brushing, plaque hardens into tartar in places the brush misses. Tartar can only be removed at the clinic. Scaling uses an ultrasonic instrument and fine hand tools to remove it, and polishing smooths the teeth so plaque sticks less.",
      "For most people a cleaning every six months is enough. People with gum disease, diabetes, braces or a smoking habit may need it more often.",
    ),
    duration: "30–45 minutes",
    visits: "1 visit",
    aftercare: [
      "Teeth may feel sensitive for a few days. A sensitivity toothpaste helps.",
      "Avoid tea, coffee and tobacco for a few hours after polishing.",
    ],
    faqs: [
      { _key: key(), question: "Does cleaning damage the enamel or loosen teeth?", answer: "No. Sometimes gaps that were filled with tartar become visible after cleaning, which can feel strange, but the teeth are not loosened by it." },
    ],
  },
  {
    title: "Tooth Extraction",
    slug: "tooth-extraction",
    image: photo("operatory-tooth-mural"),
    icon: "extraction",
    summary: "Careful removal of a tooth that can't be saved, including wisdom teeth.",
    featured: false,
    order: 11,
    body: blocks(
      "We always try to save a tooth first. When that isn't possible, because of severe decay, a broken root, advanced gum disease or a wisdom tooth with no room to come out, the tooth is removed under local anaesthesia.",
      "Before removing a tooth we talk about how the gap will be replaced, if it needs to be.",
    ),
    duration: "20–60 minutes",
    visits: "1 visit, plus a follow-up if stitches are placed",
    aftercare: [
      "Bite on the gauze for 30–45 minutes.",
      "For 24 hours, don't spit, rinse hard or use a straw, so the clot stays in place.",
      "Have cold, soft food for the first day.",
      "Don't smoke for at least 48 hours.",
    ],
    faqs: [
      { _key: key(), question: "Do all wisdom teeth need to come out?", answer: "No. Only those that cause pain, repeated swelling, decay, or damage the tooth next to them." },
    ],
  },
  {
    title: "Fillings",
    slug: "fillings",
    image: photo("treatment-room-wide"),
    icon: "filling",
    summary: "Tooth-coloured fillings that repair cavities and small chips in a single visit.",
    featured: false,
    order: 12,
    body: blocks(
      "When decay is caught early, the damaged part is removed and the tooth is rebuilt with a tooth-coloured composite filling, matched to the shade of your tooth.",
      "Small cavities often don't hurt, which is why regular check-ups matter. A cavity that is left grows towards the nerve and may then need a root canal.",
    ),
    duration: "20–40 minutes",
    visits: "1 visit",
    faqs: [
      { _key: key(), question: "Can I eat right after a filling?", answer: "Yes, once the numbness wears off, so you don't bite your cheek or lip." },
    ],
  },
  {
    title: "Mouth Ulcers & Oral Cancer Screening",
    slug: "oral-medicine",
    image: photo("dr-kavita-portrait"),
    icon: "mouth",
    summary: "Diagnosis of non-healing ulcers, burning mouth and white or red patches, with early oral cancer detection by an oral medicine specialist.",
    featured: true,
    order: 3,
    body: blocks(
      "Not every mouth problem is about the teeth. Recurring ulcers, a burning feeling in the tongue or mouth (burning mouth syndrome), dry mouth, and white or red patches need a careful examination to find the cause.",
      "Any ulcer or patch that has not healed in two to three weeks should be checked. If you use tobacco, gutkha or areca nut, a regular mouth check is important even when nothing hurts.",
      "Dr. Kavita Agrawal holds an MDS in Oral Medicine, Diagnosis & Radiology and trained at Tata Memorial Cancer Hospital, Mumbai, in diagnosing unhealed ulcers, oral cancer and pre-malignant lesions. Caught early, most of these conditions are far simpler to treat.",
    ),
    duration: "20–30 minutes",
    visits: "1 visit, with follow-up as needed",
    faqs: [
      { _key: key(), question: "What causes a burning feeling in the mouth?", answer: "It can be linked to dry mouth, vitamin deficiencies, acid reflux, some medicines, diabetes or hormonal changes, and sometimes no single cause is found. We look for causes we can treat first." },
    ],
  },
  {
    title: "Laser Dentistry",
    slug: "laser-dentistry",
    image: photo("laser-treatment"),
    icon: "laser",
    summary: "Dental laser treatment for gums and soft tissue, with less bleeding, little or no stitching and quicker healing.",
    featured: true,
    order: 4,
    body: blocks(
      "A dental laser is a focused beam of light that can cut, seal or disinfect soft tissue very precisely. Because the laser seals small blood vessels as it works, there is usually less bleeding and swelling, and stitches are often not needed.",
      "We use it for gum treatment and gum reshaping, disinfecting deep gum pockets, treating painful mouth ulcers, and minor soft-tissue procedures. You and the team wear protective glasses during the treatment.",
    ),
    duration: "15–45 minutes",
    visits: "Usually 1 visit",
    steps: [
      { _key: key(), title: "Examination", text: "We check whether laser treatment suits your problem and explain what it will feel like." },
      { _key: key(), title: "Protective glasses", text: "Everyone in the room wears glasses that protect the eyes from the laser light." },
      { _key: key(), title: "Treatment", text: "The area is numbed if needed and the laser is used in short, precise passes." },
      { _key: key(), title: "Quick recovery", text: "Most people go back to normal routine the same day." },
    ],
    aftercare: ["Avoid very hot or spicy food for a day.", "Rinse gently with warm salt water if advised."],
    faqs: [
      { _key: key(), question: "Is laser treatment safe?", answer: "Yes. Dental lasers are designed for use in the mouth, and protective glasses are worn by everyone in the room." },
    ],
  },
  {
    title: "Braces & Aligners",
    slug: "braces-and-aligners",
    image: photo("reception-smile-wall"),
    icon: "braces",
    summary: "Straighten crowded or gapped teeth with fixed braces or clear aligners, planned from start to finish.",
    featured: false,
    order: 10,
    body: blocks(
      "Crooked, crowded or gapped teeth are harder to clean and can affect the bite. Braces move them into place gradually with gentle, steady pressure. Clear aligners do the same with a series of almost invisible trays you change every couple of weeks.",
      "Treatment usually takes 12–24 months. Children are best checked around age 7–8, but adults can straighten their teeth at any age if the gums are healthy.",
    ),
    duration: "30–45 minutes per visit",
    visits: "A check every 4–6 weeks",
    faqs: [
      { _key: key(), question: "Am I too old for braces?", answer: "No. Teeth can be moved at any age as long as the gums and bone around them are healthy, which is why we check the gums first." },
    ],
  },
];

export const defaultTreatments: Treatment[] = [...treatmentList].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const defaultDoctors: Doctor[] = [
  {
    name: "Dr. Neeraj Agrawal",
    photo: photo("dr-neeraj-office"),
    role: "Periodontist & Implantologist",
    qualifications: "BDS (KGMC, Lucknow) · MDS (Govt. Dental College, Kolkata) · MNAMS",
    experienceYears: 24,
    registration: null, // CONFIRM: dental council registration number
    bio: blocks(
      "Dr. Neeraj Agrawal graduated in 2003 from King George's Medical College, Lucknow, one of India's most respected government dental colleges. He completed his MDS in Periodontology and Implantology in 2007 at Dr. R. Ahmed Dental College, Kolkata, the first dental college in India.",
      "He combines clinical expertise, modern dental techniques and a patient-first approach: understanding each patient's concern first, then planning the treatment that suits them.",
      "He has worked as a professor at People's Dental Academy and as Head of the Department of Periodontology & Implantology at Rishiraj College of Dental Sciences, Bhopal. His expertise is dental implants and gum surgery, including flap surgery for the treatment of pyorrhea.",
    ),
    highlights: [
      "Certificate of Honour from the Governor of Uttar Pradesh, Prof. Vishnu Kant Shastri (2000)",
      "Member of the National Academy of Medical Sciences (MNAMS)",
      "Former Head of Periodontology, Rishiraj College of Dental Sciences",
      "Dental implants and flap surgery for pyorrhea",
    ],
  },
  {
    name: "Dr. Kavita Agrawal",
    photo: photo("dr-kavita-desk"),
    role: "Oral Medicine & Radiology Specialist",
    qualifications: "BDS (KGMC, Lucknow) · MDS (Govt. Dental College, Mumbai)",
    experienceYears: 18,
    registration: null,
    bio: blocks(
      "Dr. Kavita Agrawal graduated in 2006 from King George's Medical College & Hospital, Lucknow, and completed her MDS in Oral Medicine, Diagnosis & Radiology in 2010 at the Government Dental College (St. George Hospital), Mumbai.",
      "She believes in a reassuring environment where patients can talk openly about their concerns and understand their options, so that every visit feels comfortable and stress-free.",
      "She trained at Tata Memorial Cancer Hospital, Mumbai, in diagnosing unhealed ulcers, oral cancer and pre-malignant lesions, and was formerly a professor at Rishiraj College of Dental Sciences and Research Centre, Bhopal. She treats mouth ulcers and burning mouth, screens for oral cancer, diagnoses jaw fractures and tumours of the bone and glands on X-ray, and does cosmetic dentistry.",
    ),
    highlights: [
      "Trained at Tata Memorial Cancer Hospital, Mumbai",
      "Mouth ulcers, burning mouth and pre-cancer detection",
      "Former professor, Rishiraj College of Dental Sciences",
      "Oral radiology and cosmetic dentistry",
    ],
  },
];

export const defaultHomepage: Homepage = {
  hero: {
    video: { url: "/videos/laser-treatment.mp4", poster: photo("laser-treatment"), caption: "Laser dentistry" },
    bookLabel: "Book on WhatsApp",
    slides: [
      {
        _key: key(),
        eyebrow: "Since 2013 · New Minal Residency, Bhopal",
        title: "Specialist dental care, with the gentleness of family.",
        highlight: "gentleness of family",
        text: "Two MDS specialists from KGMC Lucknow under one roof: Dr. Neeraj Agrawal for gums and implants, Dr. Kavita Agrawal for oral medicine and oral cancer detection.",
        image: photo("doctors-consultation-desk"),
        badge: "24+",
        badgeText: "years of care",
      },
      {
        _key: key(),
        eyebrow: "Dental implants & gum care",
        title: "Missing teeth or bleeding gums? See a periodontist.",
        highlight: "periodontist",
        text: "Dr. Neeraj Agrawal, MDS in Periodontology & Implantology, places implants and treats pyorrhea with deep cleaning and flap surgery.",
        image: photo("dr-neeraj-office"),
        buttonLabel: "Explore implants",
        buttonLink: "/treatments/dental-implants",
        badge: "MDS",
        badgeText: "periodontist",
      },
      {
        _key: key(),
        eyebrow: "Mouth ulcers & oral cancer screening",
        title: "An ulcer that won't heal deserves a specialist's eye.",
        highlight: "specialist's eye",
        text: "Dr. Kavita Agrawal, MDS in Oral Medicine & Radiology, trained at Tata Memorial Cancer Hospital, Mumbai, in detecting oral cancer early.",
        image: photo("dr-kavita-desk"),
        buttonLabel: "Get it checked",
        buttonLink: "/treatments/oral-medicine",
        badge: "18+",
        badgeText: "years of practice",
      },
      {
        _key: key(),
        eyebrow: "Laser dentistry",
        title: "Gentler gum treatment with a dental laser.",
        highlight: "dental laser",
        text: "Less bleeding, little or no stitching and quicker healing for gum and soft-tissue treatment.",
        image: photo("laser-treatment"),
        buttonLabel: "About laser treatment",
        buttonLink: "/treatments/laser-dentistry",
      },
    ],
    counters: [
      { _key: key(), value: "24+", label: "Years of experience", icon: "graduation" },
      { _key: key(), value: "2", label: "MDS specialists", icon: "users" },
      { _key: key(), value: "4.7", label: "Google rating", icon: "star" },
      { _key: key(), value: "180+", label: "Google reviews", icon: "smile" },
      { _key: key(), value: "7", label: "Days open", icon: "calendar" },
      { _key: key(), value: "2013", label: "Serving Bhopal since", icon: "building" },
    ],
  },
  sections: [
    {
      _type: "quickCardsSection",
      _key: key(),
      enabled: true,
      items: [
        { _key: key(), kind: "rating", title: "Rated by our patients", text: "Google verified reviews", buttonLabel: "Read reviews", link: null },
        { _key: key(), kind: "visit", title: "Open 7 days a week", text: "Mornings every day, evenings Monday to Saturday", buttonLabel: "Get directions", link: null },
        { _key: key(), kind: "link", title: "2 MDS specialists", text: "Gums & implants, oral medicine & oral cancer detection", buttonLabel: "Meet the doctors", link: "/about" },
      ],
    },
    {
      _type: "concernsSection",
      _key: key(),
      enabled: true,
      heading: "How can we help you today?",
      intro: "Pick the option that best describes your need. We'll fill it in on the booking form for you.",
      items: [
        { _key: key(), label: "Tooth pain", icon: "pain", treatmentSlug: "root-canal-treatment" },
        { _key: key(), label: "Bleeding gums", icon: "gums", treatmentSlug: "gum-treatment" },
        { _key: key(), label: "Missing tooth", icon: "implant", treatmentSlug: "dental-implants" },
        { _key: key(), label: "Mouth ulcer or burning", icon: "mouth", treatmentSlug: "oral-medicine" },
        { _key: key(), label: "My child's teeth", icon: "child", treatmentSlug: "childrens-dentistry" },
        { _key: key(), label: "Broken tooth", icon: "crown", treatmentSlug: "crowns-and-bridges" },
        { _key: key(), label: "Loose denture", icon: "denture", treatmentSlug: "dentures" },
        { _key: key(), label: "Cleaning & check-up", icon: "cleaning", treatmentSlug: "scaling-and-cleaning" },
      ],
    },
    {
      _type: "videoReviewsSection",
      _key: key(),
      enabled: true,
      heading: "Patient speaks",
      intro: "Hear what our patients have to say, filmed at the clinic, in their own words.",
      videos: [1, 2, 3, 4, 5].map((n) => ({ _key: key(), url: `/videos/testimonial-${n}.mp4`, poster: { local: { src: `/videos/testimonial-${n}.webp`, width: 478, height: 850 } }, name: null, caption: null })),
    },
    {
      _type: "whyTrustSection",
      _key: key(),
      enabled: true,
      heading: "Why patients trust Agrawal Dental",
      intro: null,
      image: photo("dr-kavita-child-patient"),
      boxes: [
        { _key: key(), title: "Specialist doctors", icon: "graduation", points: ["MDS periodontist & implantologist", "MDS in oral medicine & radiology", "Both studied at KGMC, Lucknow", "Both have taught at dental colleges in Bhopal"] },
        { _key: key(), title: "24+ years of experience", icon: "award", points: ["Dr. Neeraj Agrawal: 24+ years", "Dr. Kavita Agrawal: 18+ years", "Clinic serving Bhopal since 2013", "Patients from across India and abroad"] },
        { _key: key(), title: "Modern dentistry", icon: "sparkles", points: ["Laser dentistry for gums and soft tissue", "Dental implants and flap surgery", "Oral cancer screening by a trained specialist", "Modern chairs and instruments"] },
        { _key: key(), title: "Safety you can see", icon: "shield", points: ["Instruments steam-sterilised in an autoclave", "Sealed pouches opened in front of you", "Single-use gloves, masks and needles", "Plan and cost explained before treatment"] },
      ],
    },
    { _type: "bookingStripSection", _key: key(), enabled: true, heading: "Book an appointment at Agrawal Dental", intro: "Leave your name and number. The request opens on WhatsApp, and we reply with a time.", buttonLabel: "Book now" },
    {
      _type: "treatmentsSection",
      _key: key(),
      enabled: true,
      heading: "Treatments at Agrawal Dental",
      intro: null,
      onlyFeatured: false,
      layout: "tiles",
      buttonLabel: "All treatments",
    },
    { _type: "beforeAfterSection", _key: key(), enabled: true, heading: "Smiles we've transformed", intro: "Slide to see the difference treatment makes.", note: "Results differ from person to person." },
    {
      _type: "doctorsSection",
      _key: key(),
      enabled: true,
      heading: "Meet our specialists",
      intro: "Skilled, qualified and caring. Both doctors studied at King George's Medical College, Lucknow, and completed their masters at government dental colleges.",
      points: [
        { _key: key(), value: "2 MDS", title: "Specialist doctors", text: "Periodontology & implantology, oral medicine & radiology" },
        { _key: key(), value: "42+", title: "Years of combined experience", text: "24+ years and 18+ years in practice" },
        { _key: key(), value: "KGMC", title: "Lucknow alumni", text: "One of India's most respected government dental colleges" },
      ],
      buttonLabel: "Meet our doctors",
    },
    { _type: "statsSection", _key: key(), enabled: false, showGoogle: true, items: [] },
    { _type: "clinicSection", _key: key(), enabled: true, heading: "Step inside the clinic", intro: "Bright treatment rooms, a calm lounge and an awards wall that tells its own story. Have a look before your first visit.", photos: photos("reception-lounge", "treatment-hall", "operatory-tooth-mural", "corridor-awards-wall", "consultation-room", "smile-therapy-wall", "clinic-exterior-night", "operatory-chair") },
    {
      _type: "awardsSection",
      _key: key(),
      enabled: true,
      heading: "Recognised by peers and the community",
      intro: "Honours from dental associations, colleges and community bodies, on display in the clinic.",
      honours: [
        "Certificate of Honour from the Governor of Uttar Pradesh",
        "Academic Excellence award, 2012",
        "Indian Dental Association, Bhopal branch",
        "Future Dental Professionals Program, People's University",
        "Honoured by the Madhya Pradesh Agrawal Mahasabha",
        "Member, National Academy of Medical Sciences (MNAMS)",
      ],
      photos: photos("awards-cabinet-academic", "awards-cabinet-honours", "awards-plaques", "awards-cabinet-ida", "honour-agrawal-mahasabha"),
    },
    {
      _type: "safetySection",
      _key: key(),
      enabled: false,
      heading: "Every instrument, sterilised for every patient",
      intro: "This is the part of a dental visit people worry about most, so here is exactly what happens.", // CONFIRM steps with the clinic
      steps: [
        { _key: key(), title: "Cleaned", text: "Used instruments are scrubbed and cleaned to remove every trace of the last use.", icon: "hygiene" },
        { _key: key(), title: "Sealed", text: "They are packed into sealed sterilisation pouches.", icon: "sealed" },
        { _key: key(), title: "Steam sterilised", text: "The pouches go into an autoclave, which uses high-pressure steam to kill bacteria and viruses.", icon: "steam" },
        { _key: key(), title: "Opened in front of you", text: "Gloves, masks, needles and suction tips are single-use, and fresh pouches are opened at your appointment.", icon: "shield" },
      ],
    },
    {
      _type: "communitySection",
      _key: key(),
      enabled: true,
      heading: "Care that reaches beyond the clinic",
      intro: "Free dental check-up and awareness camps for school children, anganwadi mothers and senior citizens across Bhopal.",
      points: [
        { _key: key(), title: "School camps", text: "Brushing lessons and check-ups for hundreds of children." },
        { _key: key(), title: "Anganwadi camps", text: "Check-ups for mothers and toddlers in their own neighbourhood." },
        { _key: key(), title: "Senior citizens", text: "Free camps for elders, including survivors of the Bhopal gas tragedy." },
      ],
      photos: photos("camp-school-children", "camp-anganwadi", "camp-senior-citizens", "camp-kids-cheering", "school-visit", "camp-school-teaching"),
      video: { url: "/videos/school-camp.mp4", poster: { local: { src: "/videos/school-camp.webp", width: 1024, height: 576 } } },
      formHeading: "Bring a dental camp to your school, society or workplace",
      formText: "Free check-ups and expert advice from our doctors.",
      buttonLabel: "Request a camp",
    },
    {
      _type: "moreLinksSection",
      _key: key(),
      enabled: true,
      heading: "More than a dental clinic",
      intro: "Our commitment doesn't end at treatment. It begins with care.",
      items: [
        { _key: key(), label: "Patient videos", icon: "video", link: "/reviews" },
        { _key: key(), label: "Gallery", icon: "camera", link: "/gallery" },
        { _key: key(), label: "Awards", icon: "award", link: "/about#awards" },
        { _key: key(), label: "Dental camps", icon: "heart", link: "/gallery" },
        { _key: key(), label: "Our doctors", icon: "users", link: "/about" },
        { _key: key(), label: "Timings & map", icon: "map", link: "/contact" },
      ],
    },
    { _type: "reviewsSection", _key: key(), enabled: true, heading: "What patients say", intro: null },
    { _type: "blogSection", _key: key(), enabled: true, heading: "Dental insights from our doctors' clinic", intro: "Plain-language answers to the questions patients ask us most.", count: 3, buttonLabel: "Explore more articles" },
    { _type: "faqSection", _key: key(), enabled: true, heading: "Frequently asked questions", intro: null, limit: 8 },
    { _type: "visitSection", _key: key(), enabled: true, heading: "Visit us", intro: null },
    {
      _type: "ctaSection",
      _key: key(),
      enabled: false,
      heading: "Your smile deserves a specialist.",
      intro: "Send a request with your problem in a line or two. We'll reply on WhatsApp with a time.",
      buttonLabel: "Send a booking request",
    },
  ],
};

const milestones = [
  { _key: key(), year: "2003", title: "Dr. Neeraj graduates from KGMC, Lucknow", text: "BDS from King George's Medical College, one of India's top government dental colleges." },
  { _key: key(), year: "2006", title: "Dr. Kavita graduates from KGMC, Lucknow", text: "BDS from King George's Medical College & Hospital." },
  { _key: key(), year: "2007", title: "MDS in Periodontology & Implantology", text: "Dr. Neeraj completes his masters at Dr. R. Ahmed Dental College, Kolkata, the first dental college in India." },
  { _key: key(), year: "2010", title: "MDS in Oral Medicine & Radiology", text: "Dr. Kavita completes her masters at the Government Dental College (St. George Hospital), Mumbai, and trains at Tata Memorial Cancer Hospital." },
  { _key: key(), year: "2013", title: "The clinic opens at Minal Residency", text: "Dr. Neeraj Agrawal's clinic opens in Bhopal, near Ayodhya Bypass Road on J.K. Road." },
  { _key: key(), year: "Bhopal", title: "Teaching the next generation", text: "Both doctors teach at dental colleges in Bhopal; Dr. Neeraj heads the Periodontology department at Rishiraj College of Dental Sciences." },
  { _key: key(), year: "Today", title: "Patients from Bhopal, across India and abroad", text: "A modern specialist clinic at New Minal Residency, rated 4.7 by 180+ patients on Google." },
];

export const defaultAbout: AboutPage = {
  heading: "A specialist clinic with a family's warmth",
  intro: "Established in 2013 at Minal Residency, Bhopal, and run by a husband-and-wife team of MDS specialists. We care for your smile, every step of the way.",
  image: photo("team-lobby"),
  body: blocks(
    "Dr. Neeraj Agrawal and Dr. Kavita Agrawal both studied at King George's Medical College, Lucknow, and went on to masters degrees at government dental colleges in Kolkata and Mumbai. Between them they bring specialist training in gums, implants, oral medicine, radiology and oral cancer detection.",
    "Both have taught at dental colleges in Bhopal, and that habit of explaining carries into every appointment: you'll see your X-ray, understand the options and know the cost before any treatment starts.",
    "Since opening in 2013, the clinic has cared for patients from Bhopal, from across India and from abroad. It is equipped with modern dental technology and instruments for safe, efficient treatment, and is easy to reach on J.K. Road, near Ayodhya Bypass Road.",
    "Outside the clinic the team runs free check-up and awareness camps for school children, anganwadi mothers and senior citizens.",
  ),
  highlights: [
    { _key: key(), title: "Gum and implant specialist", text: "Healthy gums come first, because every other treatment depends on them." },
    { _key: key(), title: "Oral medicine & cancer detection", text: "Non-healing ulcers and white or red patches are examined by a trained specialist." },
    { _key: key(), title: "Explained before it starts", text: "You'll know the plan, the number of visits and the cost before treatment begins." },
    { _key: key(), title: "The whole family", text: "Children, adults and grandparents, all under one roof." },
  ],
  milestones,
  doctorsHeading: "Meet our specialists",
  journeyHeading: "Two decades of learning, teaching and caring",
  ctaHeading: "Come and see the clinic",
  ctaText: "Send a booking request on WhatsApp and we'll reply with a time that suits you.",
};

export const defaultGallery: Gallery = {
  heading: "Gallery",
  intro: "The clinic, the doctors, our awards and the camps we run across Bhopal.",
  photos: photos(
    "doctors-consultation-desk", "reception-lounge", "treatment-hall", "dr-neeraj-portrait", "dr-kavita-portrait", "corridor-awards-wall",
    "operatory-tooth-mural", "dr-kavita-child-patient", "team-lobby", "awards-cabinet-academic", "consultation-room", "camp-school-children",
    "dr-neeraj-treatment", "smile-therapy-wall", "clinic-exterior-night", "awards-cabinet-honours", "camp-anganwadi", "treatment-hall-patient",
    "entrance-signboard", "dr-neeraj-procedure", "team-reception", "awards-plaques", "camp-senior-citizens", "operatory-chair",
    "child-thumbs-up", "reception-smile-wall", "awards-shelf-entrance", "camp-kids-cheering", "dr-kavita-desk", "front-desk",
    "procedure-with-assistant", "honour-agrawal-mahasabha", "waiting-area", "school-visit", "dr-neeraj-office", "clinic-facade-lights",
    "procedure-examination", "awards-cabinet-ida", "camp-school-teaching", "treatment-room-wide", "dental-association-meet", "felicitation",
  ),
  beforeAfter: [],
};

export const defaultReviews: Reviews = {
  heading: "Patient reviews",
  intro: "Rated 4.7 by more than 180 patients on Google. Here are a few of them, in their own words.",
  items: [],
};

export const defaultFaqs: Faqs = {
  heading: "Questions",
  items: [
    { _key: key(), question: "How do I book an appointment?", answer: "Fill in the booking form on this website and press \"Send on WhatsApp\". Your request reaches the clinic on WhatsApp and we reply to confirm a time. You can also call us." },
    { _key: key(), question: "What should I bring to my first visit?", answer: "Any old dental X-rays or reports, a list of medicines you take, and details of conditions like diabetes, blood pressure or heart problems, or a pregnancy." },
    { _key: key(), question: "Will the treatment hurt?", answer: "Anything that could hurt is done under local anaesthesia. Tell us if you are nervous. We explain each step and you can raise a hand to pause at any time." },
    { _key: key(), question: "How often should I get my teeth checked?", answer: "Every six months for most people. If you have gum problems, diabetes or braces we may suggest more frequent visits." },
    { _key: key(), question: "Will I know the cost before treatment?", answer: "Yes. After the check-up we explain the options and their costs, and treatment starts only once you agree." },
    { _key: key(), question: "I have a toothache right now. What should I do?", answer: "Call the clinic and tell us. We try to see patients in pain the same day. Until then, take a painkiller you normally use and avoid very hot or cold food." },
    { _key: key(), question: "At what age should a child first see a dentist?", answer: "Around the first birthday, or when the first tooth appears." },
  ],
};

/**
 * Plain text → Portable Text for articles. Blank line = new paragraph.
 * "## " heading, "### " sub-heading, "> " quote, lines starting "- " a bullet list,
 * lines starting "1. " a numbered list.
 */
function article(text: string): PortableTextBlock[] {
  const out: PortableTextBlock[] = [];
  const block = (t: string, style = "normal", list?: "bullet" | "number"): PortableTextBlock => ({
    _type: "block",
    _key: key(),
    style,
    markDefs: [],
    ...(list ? { listItem: list, level: 1 } : {}),
    children: [{ _type: "span", _key: key(), text: t, marks: [] }],
  });
  for (const chunk of text.trim().split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (!lines.length) continue;
    if (lines[0].startsWith("### ")) out.push(block(lines[0].slice(4), "h3"));
    else if (lines[0].startsWith("## ")) out.push(block(lines[0].slice(3), "h2"));
    else if (lines[0].startsWith("> ")) out.push(block(lines.map((l) => l.replace(/^>\s*/, "")).join(" "), "blockquote"));
    else if (lines.every((l) => l.startsWith("- "))) lines.forEach((l) => out.push(block(l.slice(2), "normal", "bullet")));
    else if (lines.every((l) => /^\d+\.\s/.test(l))) lines.forEach((l) => out.push(block(l.replace(/^\d+\.\s/, ""), "normal", "number")));
    else out.push(block(lines.join(" ")));
  }
  return out;
}

export const defaultBlogPage: BlogPage = {
  heading: "Dental insights",
  intro: "Plain-language answers to the questions patients ask us most, on gums, implants, mouth ulcers, children's teeth and everyday care.",
  image: photo("operatory-tooth-mural"),
};

const disclaimer = "This article is general information and does not replace a dental examination. If you have a problem, please get it checked.";

export const defaultBlogPosts: BlogPost[] = [
  {
    title: "Dental implant, bridge or denture: which one replaces a missing tooth?",
    slug: "implant-bridge-or-denture",
    excerpt: "Three ways to fill a gap, and how they differ in comfort, lifespan and what they ask of the teeth beside them.",
    cover: photo("dr-neeraj-procedure"),
    category: "Dental implants",
    publishedAt: "2026-11-12T09:00:00.000Z",
    featured: true,
    treatmentSlug: "dental-implants",
    body: article(`
A missing tooth is more than a gap in your smile. The teeth beside it slowly lean into the space, the tooth above or below it grows out of position, and the bone under the gap shrinks because nothing is chewing on it. Replacing the tooth early avoids most of this.

There are three common options.

## Dental implant

An implant is a small titanium post placed in the jawbone where the root was. After a few months the bone grows around it and holds it firmly, and a crown is fixed on top.

- Looks and feels closest to a natural tooth.
- The teeth next to the gap are not cut down.
- Keeps the bone in place, because the post is chewed on like a root.
- Needs a healthy gum and enough bone, so an X-ray check comes first.
- Takes the longest, usually a few months from start to finish.

## Dental bridge

A bridge joins an artificial tooth to crowns placed on the teeth on either side of the gap, all in one fixed piece.

- Faster than an implant, usually two or three visits.
- The neighbouring teeth have to be shaved down to carry the crowns.
- Needs careful cleaning underneath, with floss threaders or a water flosser.

## Removable denture

A denture is a set of artificial teeth you take out at night. It can replace one tooth, several, or a full jaw.

- The most affordable option, and quick to make.
- Can feel loose over time as the gum and bone change. Two implants in the lower jaw can make a denture far more stable.
- Needs daily cleaning and a regular fit check.

## How to choose

There is no single best answer. The right option depends on how many teeth are missing, the health of your gums and bone, other medical conditions such as diabetes, whether you smoke, and your budget. A check-up with an X-ray tells your dentist what is possible, and they should explain the options, the number of visits and the cost before anything starts.

${disclaimer}
`),
  },
  {
    title: "Bleeding gums: what it means and when to see a dentist",
    slug: "bleeding-gums",
    excerpt: "Gums that bleed when you brush are a warning sign, not a reason to brush less. Here is what usually causes it and what to do.",
    cover: photo("procedure-with-assistant"),
    category: "Gum care",
    publishedAt: "2026-11-18T09:00:00.000Z",
    treatmentSlug: "gum-treatment",
    body: article(`
Healthy gums do not bleed. If yours bleed when you brush or floss, or look red, swollen or shiny, they are inflamed. That is common, and it is also the earliest sign of gum disease.

## What usually causes it

Plaque is the soft, sticky film that builds up on teeth every day. If it is not cleaned off well, it hardens into tartar along the gum line, and the bacteria in it irritate the gums. Other things that make it worse include smoking, diabetes, pregnancy and some medicines.

## Do not stop brushing

Many people brush the bleeding area less because it hurts or bleeds. That lets more plaque stay, and the gums get worse. Brush gently twice a day with a soft brush, and clean between the teeth once a day. Bleeding from healthy-but-inflamed gums usually settles within one to two weeks of good cleaning.

## Signs you need to see a dentist

- Bleeding that continues after two weeks of careful cleaning.
- Bad breath or a bad taste that does not go away.
- Gums pulling back, so teeth look longer.
- Teeth that feel loose or have started to move.
- Pus or a swelling on the gum.

## How it is treated

Early gum disease (gingivitis) clears up with a professional cleaning and better home care. When the bone around the teeth is already affected (periodontitis, often called pyorrhea), the dentist cleans below the gum line, and sometimes does minor gum surgery to reach deep pockets. A periodontist is the specialist for this.

The earlier it is treated, the more of your own teeth you keep.

${disclaimer}
`),
  },
  {
    title: "A mouth ulcer that has not healed in three weeks: what to do",
    slug: "mouth-ulcer-not-healing",
    excerpt: "Most mouth ulcers heal in a week or two. One that does not should be checked by a dentist, especially if you use tobacco.",
    cover: photo("dr-kavita-desk"),
    category: "Mouth ulcers & oral cancer",
    publishedAt: "2026-11-05T09:00:00.000Z",
    treatmentSlug: "oral-medicine",
    body: article(`
Almost everyone gets a mouth ulcer now and then. Most are small, painful and gone in a week or two. The ones to take seriously are the ulcers that stay.

## When to get it checked

See a dentist if any of these is true:

- An ulcer or sore has not healed in two to three weeks.
- A white or red patch inside the mouth that does not rub off.
- A lump or thickened area in the cheek, tongue or gum.
- Difficulty or pain in swallowing, or in opening the mouth fully.
- A tooth that becomes loose for no clear reason.
- Numbness in the tongue, lip or chin.

Having one of these does not mean it is serious. Most turn out to be something simple, such as a sharp tooth rubbing the cheek or an ill-fitting denture. The point of checking is that if it is serious, finding it early makes treatment far simpler.

## Who should be extra careful

The risk of oral cancer is higher in people who chew tobacco, gutkha, paan or areca nut, smoke, or drink alcohol regularly. If that is you, a mouth check once or twice a year is worth it even when nothing hurts.

## What happens at the visit

The dentist looks at the whole mouth, the tongue and the neck, asks how long the problem has been there, and may take an X-ray. If something looks suspicious, a small sample (biopsy) is sent to the laboratory. A specialist in oral medicine is trained to tell the harmless ulcers from the ones that need more attention.

## Other causes of a sore or burning mouth

A burning feeling in the mouth or tongue, or a dry mouth, can come from vitamin deficiencies, diabetes, acid reflux, some medicines or stress. These can usually be treated once the cause is found.

${disclaimer}
`),
  },
  {
    title: "Your child's first dental visit: what to expect",
    slug: "childs-first-dental-visit",
    excerpt: "The best time is around the first birthday. The first visit is short, and the goal is for your child to feel at home.",
    cover: photo("dr-kavita-child-patient"),
    category: "Children's teeth",
    publishedAt: "2026-10-28T09:00:00.000Z",
    treatmentSlug: "childrens-dentistry",
    body: article(`
Many parents wait until a child complains of pain. By then the visit is often a stressful one. A first visit around the first birthday, or when the first tooth appears, is gentler for everyone.

## What happens

The first visit is short. The dentist shows the chair and the instruments, counts the teeth, checks the gums and bite, and talks to you about brushing, feeding and habits. Treatment is rarely needed at this stage. The aim is for the clinic to become a familiar place.

## How to prepare your child

- Talk about it in a simple, happy way. Avoid words like "pain" or "injection".
- Do not use the dentist as a threat.
- Choose a time when your child is rested and fed.
- Stay calm yourself. Children pick up on worry.

## Milk teeth matter

Milk teeth fall out, but they hold the space for the adult teeth and help your child chew and speak. A decayed milk tooth can cause pain and infection, and can affect the adult tooth waiting underneath.

## Simple habits that protect little teeth

- Start brushing with the first tooth, using a smear of fluoride toothpaste the size of a grain of rice. From age three, a pea-sized amount.
- Avoid putting a child to sleep with a milk or sugary bottle.
- Keep sweets and sticky snacks to mealtimes rather than all day.
- Visit every six months for a check-up. Fluoride and sealants on the chewing surfaces help prevent cavities.

## Thumb-sucking and crowded teeth

Thumb-sucking beyond the age of about four can push the front teeth forward. Ask the dentist early if the habit continues, and about when to check the bite as the adult teeth come in.

${disclaimer}
`),
  },
  {
    title: "How to brush and floss properly: a simple daily routine",
    slug: "how-to-brush-and-floss",
    excerpt: "Two minutes, twice a day, and a few minutes of cleaning between the teeth. A routine that actually protects your gums.",
    cover: photo("procedure-examination"),
    category: "Everyday care",
    publishedAt: "2026-10-20T09:00:00.000Z",
    treatmentSlug: "scaling-and-cleaning",
    body: article(`
Most dental problems begin with plaque that was not cleaned off. A good routine takes less than five minutes a day.

## Brushing

1. Use a soft brush and a fluoride toothpaste, a pea-sized amount.
2. Hold the brush at a slight angle towards the gum line.
3. Move in small, gentle circles, not hard back-and-forth scrubbing.
4. Clean every surface: outside, inside and the chewing surface of each tooth.
5. Brush for two minutes, morning and before bed.
6. Brush your tongue lightly too. It helps with bad breath.

Hard brushing does not clean better. It wears the gum and the neck of the tooth, and causes sensitivity.

## Cleaning between the teeth

A brush cannot reach the sides of the teeth, which is where gum disease and cavities between teeth begin. Once a day, clean there with floss or small interdental brushes. If your gums bleed at first, keep going gently. It settles within a week or two as the gums become healthy.

## Other small things that help

- Change your brush every three months, or sooner if the bristles splay.
- Wait about 30 minutes after acidic food or drinks before brushing.
- Cut down on sugary snacks between meals.
- Do not smoke or chew tobacco.

## Why a professional cleaning is still needed

Once plaque hardens into tartar, no amount of brushing removes it. A cleaning at the clinic, usually every six months, removes tartar and stains and gives the dentist a chance to catch a problem early.

${disclaimer}
`),
  },
];

export const defaultMagazinePage: MagazinePage = {
  navLabel: "Muskaan",
  title: "Muskaan",
  subtitle: "The Smile Diaries",
  issue: "Issue 01 · Winter 2026",
  coverImage: photo("smile-therapy-wall"),
  coverLine: "Real patients. Real diaries. Before & after.",
  hint: "Scroll to turn the pages",
  contentsHeading: "Inside this issue",
  editorHeading: "From the editors' desk",
  editorNote:
    "Every smile has a story: a day it was hidden, and a day it came back.\n\nThese pages are patient diaries. Each one is written before treatment and again afterwards, next to the photographs taken at the clinic, so the next person who is worried knows what to expect.\n\nTurn the page, and take your time.",
  editorSignature: "The team at Agrawal Dental & Oral Care",
  backHeading: "Your story could be on the next page.",
  backText: "Tell us what's bothering you. We'll examine, explain the options and the cost, and only then begin.",
  backButton: "Book a visit",
  disclaimer: "Patient names are shortened for privacy. Results differ from person to person, and every treatment is planned after an examination.",
};

/**
 * Starter stories so the magazine is not empty. The photos are the clinic's own before/after
 * photos; the diary words are sample text. Replace each story with the patient's real words, with
 * their written permission, in Studio → Magazine stories.
 */
export const defaultMagazineCases: MagazineCase[] = [
  {
    title: "The stains I stopped noticing",
    patient: "R. S.",
    patientMeta: "38 · Bhopal",
    treatmentLabel: "Scaling & polishing",
    treatmentSlug: "scaling-and-cleaning",
    duration: "1 visit · about 45 minutes",
    pullQuote: "I keep checking the mirror, just to be sure.",
    order: 1,
    beforeImage: photo("magazine-cleaning-before"),
    afterImage: photo("magazine-cleaning-after"),
    beforeCaption: "Pre-treatment photo",
    afterCaption: "Post-treatment photo",
    beforeLabel: "Day 1",
    beforeEntry:
      "Honestly, I only came because my family kept hinting. Years of strong chai and putting off check-ups, and now there are brown lines between my teeth that I had stopped looking at.\n\nI smile with my lips closed in photos. The doctor looked, said it was mostly tartar and surface stains, nothing scary, and that it could be cleaned in a single sitting. I wish I had come sooner.",
    afterLabel: "Day 14",
    afterEntry:
      "Forty-five minutes, no pain, just a tickle and some cold sensitivity that evening, gone in two days.\n\nMy teeth are the colour they were meant to be. I keep checking the mirror, just to be sure. I booked my six-month check-up before leaving.",
    doctorNote: "Hard tartar and stains collect where a brush cannot reach. A professional cleaning every six months keeps the gums healthy and prevents much of what we treat later.",
  },
  {
    title: "The smile I stopped hiding",
    patient: "A. K.",
    patientMeta: "27 · Bhopal",
    treatmentLabel: "Front-teeth makeover",
    treatmentSlug: "crowns-and-bridges",
    duration: "2 visits over 2 weeks",
    pullQuote: "I stopped covering my mouth when I laugh.",
    order: 2,
    beforeImage: photo("magazine-veneers-before"),
    afterImage: photo("magazine-veneers-after"),
    beforeCaption: "Pre-treatment photo",
    afterCaption: "Post-treatment photo",
    beforeLabel: "Day 1",
    beforeEntry:
      "Two of my front teeth are uneven, and a shade darker than the rest. For years I have covered my mouth when I laugh, and I choose photos where my teeth do not show.\n\nThe doctor explained what could be done, showed me how the new tooth would look (that is the little tooth in the photo!), and told me the plan and the cost before anything started.",
    afterLabel: "Day 21",
    afterEntry:
      "Fitted in two short visits. Same shape on both sides, same colour as my other teeth. Nobody said 'you got something done', they only said I looked happy.\n\nI stopped covering my mouth when I laugh. That alone was worth it.",
    doctorNote: "Front-teeth restorations are matched to the shape and shade of the neighbouring teeth. Good home care and regular check-ups help them last.",
  },
  {
    title: "Closing the gap",
    patient: "V. M.",
    patientMeta: "34 · Bhopal",
    treatmentLabel: "Front-teeth gap correction",
    duration: "1–2 visits",
    pullQuote: "Both front teeth finally look like a pair.",
    order: 3,
    beforeImage: photo("magazine-gap-before"),
    afterImage: photo("magazine-gap-after"),
    beforeCaption: "Pre-treatment photo",
    afterCaption: "Post-treatment photo",
    beforeLabel: "Day 1",
    beforeEntry:
      "The gap between my two front teeth has bothered me since school. People call it cute. I never did.\n\nThe doctor went through the options: closing it with tooth-coloured material, braces, or crowns, and which one would suit my teeth and my time. We picked the one that needed the fewest visits.",
    afterLabel: "Day 10",
    afterEntry:
      "Done. Both front teeth finally look like a pair, and my tongue keeps finding the place where the gap used to be, a funny little thing I keep noticing.\n\nSix-monthly check-ups from now on.",
    doctorNote: "A gap between the front teeth can be closed in more than one way. The best option depends on the teeth, gums and bite, which is why we examine first.",
  },
  {
    title: "Finding my smile again",
    patient: "S. D.",
    patientMeta: "52 · Bhopal",
    treatmentLabel: "Smile restoration",
    treatmentSlug: "crowns-and-bridges",
    duration: "Several visits over a month",
    pullQuote: "I had not realised I was smiling.",
    order: 4,
    beforeImage: photo("magazine-smile-before"),
    afterImage: photo("magazine-smile-after"),
    beforeCaption: "Pre-treatment photo",
    afterCaption: "Post-treatment photo",
    beforeLabel: "Day 1",
    beforeEntry:
      "A few of my front teeth are worn short and uneven, and I had slowly stopped smiling in family photos. I talk with a hand near my mouth without even noticing.\n\nThe doctor listened first, then explained the plan step by step, including the cost. Nothing began until I said yes.",
    afterLabel: "Day 30",
    afterEntry:
      "I wore a temporary set first, to get used to the shape, and then the final teeth were fitted. It felt natural within days.\n\nLast week a relative said I looked so happy in a photo. I had not realised I was smiling.",
    doctorNote: "A temporary set lets patients see and feel the new shape before the final restoration is made, and changes can still be made at that stage.",
  },
  {
    title: "Eating roti again",
    patient: "M. P.",
    patientMeta: "61 · Bhopal",
    treatmentLabel: "Dental implants & fixed bridge",
    treatmentSlug: "dental-implants",
    duration: "About 4 months · several visits",
    pullQuote: "The first thing I ate was a proper roti and dal.",
    order: 5,
    beforeImage: photo("magazine-implants-before"),
    afterImage: photo("magazine-implants-after"),
    beforeCaption: "Pre-treatment photo",
    afterCaption: "Post-treatment photo",
    beforeLabel: "Day 1",
    beforeEntry:
      "Most of my teeth were gone or loose, and for two years I lived on soft food: dal, khichdi, tea. I stopped going to weddings because I did not want to eat in front of people.\n\nThe doctor took X-rays first, then explained that implants with a fixed bridge could let me chew properly, that it takes months, and that healing has to finish before the final teeth are made.",
    afterLabel: "Month 4",
    afterEntry:
      "Four months and a few visits. The final bridge was fitted in one sitting. The first thing I ate was a proper roti and dal.\n\nI clean carefully, come for every follow-up, and I have started going to weddings again.",
    doctorNote: "Implants need healthy gums and enough bone, which is checked with an X-ray first. Healing time and care at home decide how long the result lasts.",
  },
];

export const defaultFacilities: Facilities = {
  navLabel: "Facilities",
  heading: "Everything behind a good dental visit",
  intro: "The treatments we offer, the instruments that make them precise, and the safety steps that protect you, all in one place.",
  image: photo("operatory-chair"),
  glanceHeading: "What the clinic has",
  glanceIntro: "Tap any facility to see what it is and why it matters to you.",
  tabTreatmentsLabel: "Treatments",
  tabTreatmentsText: "What we treat",
  tabInstrumentsLabel: "Instruments",
  tabInstrumentsText: "The equipment behind it",
  tabSafetyLabel: "Patient safety",
  tabSafetyText: "How we protect you",
  treatmentsHeading: "Treatments for the whole family",
  treatmentsIntro: "Each page explains how a treatment is done, how many visits it takes and how to look after your teeth afterwards.",
  specialCareHeading: "Care for medically compromised patients",
  specialCareText: "Pregnancy gingivitis, blood-related diseases, kidney and liver conditions and other health problems need special care in the dental chair. We plan the treatment around your health. See how, under Patient safety.",
  instrumentsHeading: "The instruments that make it precise",
  instrumentsIntro: "Eleven facilities, each explained in plain language: what it does, and what it means for you.",
  safetyHeading: "Safe by design, not by promise",
  safetyIntro:
    "Safety in a dental clinic is a set of small habits, repeated every time: instruments that are sterilised, X-rays kept to the lowest useful dose, and a medical history checked before treatment. Here is what happens behind the scenes.",
  safetyBadges: [
    { _key: key(), title: "Autoclave + UV chamber", text: "Digital sterilisation for every instrument", icon: "steam" },
    { _key: key(), title: "Digital X-rays", text: "Minimal radiation exposure", icon: "checkup" },
    { _key: key(), title: "Health checked first", text: "Special care for medically compromised patients", icon: "heart" },
  ],
  journeyHeading: "The journey of an instrument",
  journeyIntro: "From your mouth to the next patient's, an instrument goes through six stages. Scroll down to follow it.",
  journey: [
    { _key: key(), title: "Used and set aside", text: "After treatment, instruments are moved away from the chair straight away, so that nothing touches clean surfaces.", icon: "tooth" },
    { _key: key(), title: "Cleaned", text: "Blood, saliva and debris are scrubbed away. Sterilisation only works on an instrument that is clean first.", icon: "hygiene" },
    { _key: key(), title: "Sealed in a pouch", text: "Clean instruments are packed in sealed sterilisation pouches, so they stay sterile until the moment they are opened.", icon: "sealed" },
    { _key: key(), title: "Steam sterilised", text: "The pouches go into the autoclave, where steam under high pressure kills bacteria, viruses and spores. A digital control tracks every cycle.", icon: "steam" },
    { _key: key(), title: "Kept in the UV chamber", text: "Sterile instruments wait in a UV chamber until they are needed.", icon: "shield" },
    { _key: key(), title: "Opened in front of you", text: "Your instruments come out of their sealed pouch at your appointment, so you can see for yourself that they are fresh.", icon: "sparkles" },
  ],
  careHeading: "Tell us about your health",
  careIntro: "Some conditions change how, and when, a dental treatment should be done. Pick the one that applies to you to see what we do. None of this replaces your own doctor's advice.",
  conditions: [
    { _key: key(), title: "Pregnancy", text: "Gums often turn red and bleed more in pregnancy (pregnancy gingivitis). We keep treatment gentle, choose the safest timing, avoid unnecessary X-rays and medicines, and speak to your gynaecologist when needed.", icon: "child" },
    { _key: key(), title: "Diabetes", text: "Healing is slower, and gum disease more common, when blood sugar runs high. We ask for a recent sugar report, plan procedures around your meals and medicines, and watch healing closely.", icon: "water" },
    { _key: key(), title: "Blood pressure & heart", text: "We check your blood pressure before treatment, keep visits calm and short, and choose anaesthetics carefully. Please bring a list of your medicines.", icon: "heart" },
    { _key: key(), title: "Blood disorders & blood thinners", text: "Bleeding after an extraction or gum treatment needs extra planning. We ask about your blood tests and medicines, and coordinate with your physician before any surgery.", icon: "microscope" },
    { _key: key(), title: "Kidney conditions", text: "Some medicines and treatments need a changed dose or special timing in kidney disease. We plan around your dialysis days and talk to your nephrologist.", icon: "checkup" },
    { _key: key(), title: "Liver conditions", text: "The liver affects bleeding and how medicines are handled. We choose medicines carefully and take extra care with any surgery.", icon: "shield" },
    { _key: key(), title: "Allergies", text: "Tell us about allergies to medicines, latex or metals, so that we can choose gloves, anaesthetics and materials that suit you.", icon: "hygiene" },
  ],
  radiationHeading: "X-rays, kept as low as possible",
  radiationText: "A dental X-ray is only taken when it will change a decision. Digital sensors need far less radiation than film, and show the picture in seconds, so retakes are rare.",
  radiationPoints: [
    "Digital IOPA: a close-up of one tooth and its root",
    "Digital OPG: all the teeth and both jaws in one picture",
    "Taken only when the result will change your treatment",
    "Please tell us if you are pregnant before any X-ray",
  ],
  promisesHeading: "Little things you can see",
  promisesIntro: "You don't have to take our word for it. These are things you can check for yourself.", // CONFIRM each point with the clinic
  promises: [
    { _key: key(), title: "Fresh gloves and a mask", text: "A new pair of gloves for every patient, and masks on the whole team.", icon: "hygiene" },
    { _key: key(), title: "A pouch opened in front of you", text: "Look for the sealed pouch. It is opened when you are already in the chair.", icon: "sealed" },
    { _key: key(), title: "Single-use items", text: "Needles, suction tips and disposable covers are used once and thrown away.", icon: "shield" },
    { _key: key(), title: "Clean surfaces", text: "The chair, light handles and trays are wiped and disinfected between patients.", icon: "sparkles" },
    { _key: key(), title: "Ask anything", text: "If you want to know how something is cleaned, just ask. We are happy to show you.", icon: "users" },
  ],
  ctaHeading: "Questions about safety? Ask before you come.",
  ctaText: "Send your question on WhatsApp, or book a visit and see the clinic for yourself.",
};

export const defaultInstruments: Instrument[] = [
  {
    title: "Digital intraoral scanner",
    slug: "intraoral-scanner",
    art: "scanner",
    tag: "Crowns & bridges",
    brochureLine: "Digital intraoral scanner for accurate crown & bridge work",
    summary: "A small camera wand that scans your teeth in minutes, instead of biting into trays of impression paste.",
    detail: "The scanner captures thousands of images as it moves over your teeth and builds a precise 3D model on the screen. That model goes to the dental lab to make crowns, bridges and aligners that fit closely.",
    benefit: "No gagging on impression material, a quicker visit, and a closer fit for crowns and bridges.",
    order: 1,
  },
  {
    title: "Digital X-ray (IOPA & OPG)",
    slug: "digital-xray",
    art: "xray",
    photo: photo("facility-opg-xray"),
    tag: "Diagnosis",
    brochureLine: "Digital (IOPA & OPG) X-ray with minimal radiation exposure",
    summary: "Sharp digital pictures of one tooth (IOPA) or of the whole jaw (OPG), on the screen within seconds.",
    detail: "An IOPA is a close-up X-ray of a single tooth and the bone around its root. An OPG is a panoramic X-ray that shows every tooth, both jaws and the jaw joints in one picture. Digital sensors need far less radiation than old film, and the image can be enlarged and shown to you.",
    benefit: "Lower radiation, no waiting for film to develop, and you can see for yourself what the doctor sees.",
    order: 2,
  },
  {
    title: "Advanced root canal instruments",
    slug: "root-canal-instruments",
    art: "rootcanal",
    tag: "Root canals",
    brochureLine: "Advanced root canal instruments (endomotor, apex locator)",
    summary: "A motor-driven file system and an electronic apex locator that measure and clean the root canal precisely.",
    detail: "An apex locator uses a tiny electrical signal to find the exact end of the root canal, so the canal is cleaned to the right length without relying only on X-rays. The endomotor turns the fine files at a controlled speed and force, which shapes the canal smoothly.",
    benefit: "Root canal treatment that is more controlled and, in many cases, needs fewer repeat X-rays.",
    order: 3,
  },
  {
    title: "Advanced dental chairs",
    slug: "dental-chairs",
    art: "chair",
    photo: photo("operatory-chair"),
    tag: "Comfort",
    brochureLine: "Advanced dental chairs",
    summary: "Fully adjustable chairs that support your back and neck, with an overhead light that shows every detail.",
    detail: "The chair moves smoothly from sitting to lying back, and the headrest and lamp adjust to every treatment. The same chair works for a quick check-up and for a long implant procedure.",
    benefit: "Longer treatments are far easier on your back and neck, and the doctor can see and work more accurately.",
    order: 4,
  },
  {
    title: "Implant placement equipment",
    slug: "implant-equipment",
    art: "implant",
    tag: "Implants",
    brochureLine: "All the modern equipment for implant placement",
    summary: "A surgical motor, a complete implant kit and the instruments to place implants at the right depth, angle and position.",
    detail: "Placing an implant needs a surgical motor with controlled speed and cooling, drills of increasing size, and the full set of components for the implant system. Planning starts with an X-ray, so that the implant sits where there is enough bone.",
    benefit: "A planned, step-by-step procedure, done under local anaesthesia.",
    order: 5,
  },
  {
    title: "Tie-ups with good dental labs across India",
    slug: "dental-labs",
    art: "lab",
    tag: "Quality",
    brochureLine: "Tie-up with good dental labs all over India",
    summary: "Crowns, bridges, dentures and aligners are made by quality labs, chosen to suit your case.",
    detail: "Many treatments need something made outside the mouth: a crown, a bridge, a denture or a series of aligners. We work with established dental labs across India, and send them your digital scan or impression along with the exact shade and shape needed.",
    benefit: "Work made to a good standard, by a lab chosen for your type of case.",
    order: 6,
  },
  {
    title: "Oral cancer detection dye",
    slug: "cancer-detection-dye",
    art: "dye",
    tag: "Early detection",
    brochureLine: "Cancer detection dye",
    summary: "A special dye that helps the doctor spot areas in the mouth that need a closer look.",
    detail: "Non-healing ulcers and white or red patches are checked by looking, feeling and, where needed, with a dye that stains suspicious tissue differently. The dye is only a guide: it helps decide where to look closely and whether a biopsy is needed. It does not replace a biopsy.",
    benefit: "A thorough check of an ulcer that has not healed, at the stage when treatment is simplest.",
    order: 7,
  },
  {
    title: "Biopsy facility",
    slug: "biopsy-facility",
    art: "biopsy",
    tag: "Early detection",
    brochureLine: "Cancer detection biopsy facility",
    summary: "A small tissue sample, taken in the clinic, is sent to a laboratory for a definite answer.",
    detail: "If an ulcer or patch looks suspicious, a tiny piece of tissue is taken under local anaesthesia and examined under the microscope by a pathologist. This is the test that confirms or rules out disease.",
    benefit: "A clear answer, without having to look for a separate facility.",
    order: 8,
  },
  {
    title: "Tooth polisher",
    slug: "tooth-polisher",
    art: "polisher",
    tag: "Cleaning",
    brochureLine: "Tooth polisher",
    summary: "A soft rotating cup and polishing paste that smooth the teeth after cleaning.",
    detail: "After scaling removes tartar, polishing smooths the tooth surface so that plaque and stains stick less. It also lifts surface stains from tea, coffee and tobacco.",
    benefit: "Smooth, fresher-feeling teeth after every cleaning.",
    order: 9,
  },
  {
    title: "Digital sterilisation: autoclave & UV chamber",
    slug: "sterilization",
    art: "sterilizer",
    tag: "Safety",
    brochureLine: "Highly advanced digital sterilisation: autoclave and UV chamber",
    summary: "Every instrument goes through steam sterilisation and waits in a UV chamber until your appointment.",
    detail: "An autoclave uses steam under pressure to kill bacteria, viruses and spores on instruments that have been cleaned and sealed in pouches. A digital control records that each cycle reached the right temperature and time. Sterilised instruments are kept in a UV chamber until they are needed.",
    benefit: "Instruments are clean and sterile before they touch you.",
    linkToSafety: true,
    order: 10,
  },
  {
    title: "Advanced dental laser",
    slug: "dental-laser",
    art: "laser",
    photo: photo("laser-treatment"),
    video: { url: "/videos/laser-treatment.mp4", poster: photo("laser-treatment"), caption: "Laser dentistry" },
    tag: "Gums & soft tissue",
    brochureLine: "Treatment with advanced dental laser",
    summary: "A precise beam of light for gum and soft-tissue treatment, with less bleeding and quicker healing.",
    detail: "The laser cuts, seals or disinfects soft tissue very precisely. Because it seals small blood vessels as it works, there is usually less bleeding and swelling, and stitches are often not needed. Everyone in the room wears protective glasses.",
    benefit: "Gentler gum treatment, and in many cases a quicker recovery.",
    order: 11,
  },
];

export const defaultChatbot: Chatbot = {
  enabled: true,
  name: "Dental assistant",
  subtitle: "Ask about treatments, timings and care",
  welcome: "Namaste! I am the assistant of Agrawal Dental & Oral Care. Ask me about treatments, how they are done, clinic timings, or how to book. You can write in English or Hinglish.",
  placeholder: "Type your question…",
  suggestions: ["What are the clinic timings?", "Root canal ke time dard hota hai?", "How do I book an appointment?", "Do you treat children?"],
  disclaimer: "General information only, not a diagnosis. In pain or an emergency? Please call the clinic.",
  extraKnowledge: "",
  extraRules: "",
};
