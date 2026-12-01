export type NavItem = {
  href: string;
  label: string;
  /** Drawn with a small gold spark, used for the magazine. */
  accent?: boolean;
  /** The item is marked as current on these paths too. */
  match?: string[];
};

/** The menu. The names of Facilities and the magazine are set in Sanity. */
export function buildNav(magazineLabel?: string | null, facilitiesLabel?: string | null): NavItem[] {
  return [
    { href: "/", label: "Home" },
    { href: "/facilities", label: facilitiesLabel || "Facilities", match: ["/facilities", "/treatments"] },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/blog", label: "Blog" },
    { href: "/magazine", label: magazineLabel || "Magazine", accent: true },
    { href: "/contact", label: "Contact" },
  ];
}
