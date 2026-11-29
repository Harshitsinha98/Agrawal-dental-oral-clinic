import type { ReactNode } from "react";
import { Caveat, Fraunces, Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"], axes: ["opsz", "SOFT"] });

const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap", weight: ["400", "600"] });

/** Bare root. The website styles live in (site)/layout.tsx, so they never leak into the Studio. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable} ${caveat.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
