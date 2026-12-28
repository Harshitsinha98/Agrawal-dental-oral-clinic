import "../globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getChatbot, getFacilitiesPage, getMagazinePage, getSettings, getTreatments } from "@/lib/content";
import { buildNav } from "@/lib/nav";
import { clinicJsonLd } from "@/lib/seo";
import { siteUrl } from "@/lib/utils";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileBar } from "@/components/layout/mobile-bar";
import { ChatWidget } from "@/components/chat/chat-widget";
import { SocialDock } from "@/components/layout/social-dock";
import { NoticeBar } from "@/components/layout/notice-bar";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: s.seo?.title || s.clinicName, template: `%s | ${s.shortName || s.clinicName}` },
    description: s.seo?.description ?? undefined,
    openGraph: { siteName: s.clinicName, locale: "en_IN", type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#081734" };

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [settings, treatments, magazine, facilities, chatbot] = await Promise.all([getSettings(), getTreatments(), getMagazinePage(), getFacilitiesPage(), getChatbot()]);
  const nav = buildNav(magazine.navLabel, facilities);

  return (
    <Providers>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift">
        Skip to content
      </a>
      {settings.notice?.enabled && <NoticeBar text={settings.notice.text} />}
      <Header name={settings.clinicName} logo={settings.logo} logoLight={settings.logoLight} phone={settings.phone} nav={nav} />
      <main id="main" className="-mt-[84px]">
        {children}
      </main>
      <Footer settings={settings} treatments={treatments} nav={nav} />
      <SocialDock instagram={settings.instagram} facebook={settings.facebook} youtube={settings.youtube} />
      <MobileBar phone={settings.phone} whatsapp={settings.whatsapp} mapsUrl={settings.mapsUrl} />
      {chatbot.enabled !== false && process.env.GROQ_API_KEY && <ChatWidget bot={chatbot} phone={settings.phone} whatsapp={settings.whatsapp} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd(settings)).replace(/</g, "\\u003c") }} />
    </Providers>
  );
}
