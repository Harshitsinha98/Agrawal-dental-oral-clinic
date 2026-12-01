"use client";

/** Instruments page body. The selected instrument follows the address, e.g. /facilities/instruments#dental-laser. */

import { useCallback, useEffect, useState } from "react";
import type { Instrument } from "@/lib/types";
import { InstrumentExplorer } from "./instrument-explorer";

export function InstrumentsView({ instruments }: { instruments: Instrument[] }) {
  const [slug, setSlug] = useState(instruments[0]?.slug ?? "");

  const apply = useCallback(
    (hash: string, scroll: boolean) => {
      const h = decodeURIComponent(hash.replace(/^#/, ""));
      if (!instruments.some((i) => i.slug === h)) return;
      setSlug(h);
      if (scroll) document.getElementById("explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [instruments],
  );

  useEffect(() => {
    apply(window.location.hash, true);
    const on = () => apply(window.location.hash, true);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, [apply]);

  return (
    <div id="explorer" className="scroll-mt-28">
      <InstrumentExplorer
        instruments={instruments}
        selected={slug}
        onSelect={(s) => {
          setSlug(s);
          history.replaceState(null, "", `#${s}`);
        }}
      />
    </div>
  );
}
