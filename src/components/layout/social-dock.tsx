import { FacebookIcon, InstagramIcon, YouTubeIcon } from "@/components/ui/icons";

type Props = { instagram?: string | null; facebook?: string | null; youtube?: string | null };

/**
 * Social links pinned to the right edge of the screen. Each tab slides out on hover/focus
 * to show its name. YouTube gets a pulsing "Watch" tab so the clinic's videos stand out.
 */
export function SocialDock({ instagram, facebook, youtube }: Props) {
  const tab =
    "group/tab flex h-11 items-center justify-end gap-2 overflow-hidden rounded-l-2xl pl-3 pr-3 text-white shadow-lift transition-all duration-300 w-11 hover:w-36 focus-visible:w-36 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300";
  const label = "whitespace-nowrap text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover/tab:opacity-100 group-focus-visible/tab:opacity-100";
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  if (!instagram && !facebook && !youtube) return null;

  return (
    <aside aria-label="Social media" className="fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-end gap-2">
      {youtube && (
        <a href={youtube} {...ext} aria-label="Watch us on YouTube" className={`${tab} relative bg-[#ff0000] hover:w-40 focus-visible:w-40`}>
          <span className="absolute inset-0 animate-pulse rounded-l-2xl bg-white/10 motion-reduce:animate-none" aria-hidden />
          <span className={`${label} relative !opacity-100`}>Watch</span>
          <YouTubeIcon className="relative size-6 shrink-0" />
        </a>
      )}
      {instagram && (
        <a href={instagram} {...ext} aria-label="Follow us on Instagram" className={`${tab} bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]`}>
          <span className={label}>Instagram</span>
          <InstagramIcon className="size-6 shrink-0" />
        </a>
      )}
      {facebook && (
        <a href={facebook} {...ext} aria-label="Follow us on Facebook" className={`${tab} bg-[#1877f2]`}>
          <span className={label}>Facebook</span>
          <FacebookIcon className="size-6 shrink-0" />
        </a>
      )}
    </aside>
  );
}
