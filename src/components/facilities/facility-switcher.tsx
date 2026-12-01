import Link from "next/link";
import { ShieldCheck, Stethoscope, Wrench } from "lucide-react";
import type { Facilities } from "@/lib/types";
import { facilityLinks } from "@/lib/nav";
import { cn } from "@/lib/utils";

export type FacilityKey = "treatments" | "instruments" | "safety";

/** The three Facilities pages as big cards. Used on the overview, and as a compact switcher at the top of each page. */
export function facilityCards(data: Facilities) {
  return [
    { key: "treatments" as const, href: facilityLinks.treatments, label: data.tabTreatmentsLabel || "Treatments", text: data.tabTreatmentsText, Icon: Stethoscope },
    { key: "instruments" as const, href: facilityLinks.instruments, label: data.tabInstrumentsLabel || "Instruments", text: data.tabInstrumentsText, Icon: Wrench },
    { key: "safety" as const, href: facilityLinks.safety, label: data.tabSafetyLabel || "Patient safety", text: data.tabSafetyText, Icon: ShieldCheck },
  ];
}

export function FacilitySwitcher({ data, current }: { data: Facilities; current: FacilityKey }) {
  return (
    <nav aria-label="Facilities pages" className="border-b border-line bg-pearl">
      <ul className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
        {facilityCards(data).map(({ key, href, label, Icon }) => {
          const here = key === current;
          return (
            <li key={key} className="shrink-0">
              <Link
                href={href}
                aria-current={here ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
                  here ? "bg-brand-950 text-white" : "border border-line bg-white text-ink-soft hover:border-gold-300 hover:text-ink",
                )}
              >
                <Icon className={cn("size-4", here ? "text-gold-300" : "text-gold-600")} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
