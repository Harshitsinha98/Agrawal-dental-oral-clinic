import Image from "next/image";
import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "@/sanity/env";
import type { Img } from "@/lib/types";
import { cn } from "@/lib/utils";

const builder = createImageUrlBuilder({ projectId, dataset });

/**
 * The clinic's logo. Uses the logo uploaded in Sanity (Clinic details → Logo, and "Logo for dark
 * backgrounds"), or the bundled one cut out from the clinic's own artwork. On dark backgrounds
 * (`invert`) the white-lettered version is used; if only one logo exists it is turned white.
 */
export function Logo({ logo, logoLight, name, className, invert = false }: { logo?: Img; logoLight?: Img; name: string; className?: string; invert?: boolean }) {
  const light = invert && (logoLight?.local?.src || logoLight?.asset?._id) ? logoLight : null;
  const pick = light ?? logo;
  const turnWhite = invert && !light && Boolean(pick?.asset?._id);

  if (pick?.asset?._id) {
    const ratio = pick.asset.metadata?.dimensions?.aspectRatio ?? 2.7;
    const h = 56;
    return (
      <Image
        src={builder.image(pick).height(h * 2).fit("max").auto("format").url()}
        alt={name}
        width={Math.round(h * ratio)}
        height={h}
        unoptimized
        className={cn("h-10 w-auto", turnWhite && "brightness-0 invert", className)}
      />
    );
  }

  if (pick?.local?.src) {
    return <Image src={pick.local.src} alt={name} width={pick.local.width} height={pick.local.height} priority className={cn("h-10 w-auto", className)} />;
  }

  // No logo at all: a typeset wordmark.
  const [first, ...rest] = name.split(" ");
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="leading-none">
        <span className={cn("font-display block text-[1.35rem] font-semibold", invert ? "text-white" : "text-ink")}>{first}</span>
        <span className={cn("mt-1 block text-[0.62rem] font-semibold uppercase tracking-[0.2em]", invert ? "text-gold-200" : "text-gold-600")}>{rest.join(" ")}</span>
      </span>
    </span>
  );
}
