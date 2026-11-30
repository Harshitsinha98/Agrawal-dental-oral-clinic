export type NavItem = { href: string; label: string; /** Drawn with a small gold spark, used for the magazine. */ accent?: boolean };

/** The menu. The magazine's name is set in Sanity (Magazine → Name in the menu). */
export function buildNav(magazineLabel?: string | null): NavItem[] {
  return [
    { href: "/", label: "Home" },
    { href: "/treatments", label: "Treatments" },
    { href: "/about", label: "About" },
    { href: "/gallery", label: "Gallery" },
    { href: "/reviews", label: "Reviews" },
    { href: "/blog", label: "Blog" },
    { href: "/magazine", label: magazineLabel || "Magazine", accent: true },
    { href: "/contact", label: "Contact" },
  ];
}
