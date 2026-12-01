export type NavChild = {
  href: string;
  label: string;
  /** One short line under the label in the dropdown. */
  text?: string | null;
  icon?: "treatments" | "instruments" | "safety";
};

export type NavItem = {
  href: string;
  label: string;
  /** Drawn with a small gold spark, used for the magazine. */
  accent?: boolean;
  /** The item is marked as current on these paths too. */
  match?: string[];
  /** Shown as a dropdown on desktop and as indented links on phones. */
  children?: NavChild[];
};

type FacilityLabels = {
  navLabel?: string | null;
  tabTreatmentsLabel?: string | null;
  tabTreatmentsText?: string | null;
  tabInstrumentsLabel?: string | null;
  tabInstrumentsText?: string | null;
  tabSafetyLabel?: string | null;
  tabSafetyText?: string | null;
};

export const facilityLinks = {
  overview: "/facilities",
  treatments: "/treatments",
  instruments: "/facilities/instruments",
  safety: "/facilities/patient-safety",
} as const;

/** The menu. The names of Facilities, its three pages and the magazine are set in Sanity. */
export function buildNav(magazineLabel?: string | null, f: FacilityLabels = {}): NavItem[] {
  return [
    { href: "/", label: "Home" },
    {
      href: facilityLinks.overview,
      label: f.navLabel || "Facilities",
      match: ["/facilities", "/treatments"],
      children: [
        { href: facilityLinks.treatments, label: f.tabTreatmentsLabel || "Treatments", text: f.tabTreatmentsText, icon: "treatments" },
        { href: facilityLinks.instruments, label: f.tabInstrumentsLabel || "Instruments", text: f.tabInstrumentsText, icon: "instruments" },
        { href: facilityLinks.safety, label: f.tabSafetyLabel || "Patient safety", text: f.tabSafetyText, icon: "safety" },
      ],
    },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/blog", label: "Blog" },
    { href: "/magazine", label: magazineLabel || "Magazine", accent: true },
    { href: "/contact", label: "Contact" },
  ];
}
