import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";
import { JsonLd } from "@/components/seo/JsonLd";
import { LangProvider } from "@/components/i18n/LangProvider";
import { getLang } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { SiteBackground } from "@/components/background/SiteBackground";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/motion/PageTransition";
import { MagneticButtons } from "@/components/motion/MagneticButtons";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

/* Police des titres : géométrique et « tech », dans l'esprit du thème néon */
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = tr(lang);
  const siteTitle = t(
    "Moussa Kathieuness Corréa – Développeur Full Stack, Mobile & IA",
    "Moussa Kathieuness Corréa – Full Stack, Mobile & AI Developer",
  );
  const siteDescription = t(
    "Portfolio de Moussa Kathieuness Corréa, développeur full stack et mobile à Dakar, spécialiste en intelligence artificielle et automatisation. Projets, parcours et contact.",
    "Portfolio of Moussa Kathieuness Corréa, full stack and mobile developer in Dakar, specialised in artificial intelligence and automation. Projects, journey and contact.",
  );

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: siteTitle,
      template: "%s | MC Dev",
    },
    description: siteDescription,
    openGraph: {
      type: "website",
      locale: t("fr_FR", "en_US"),
      siteName: "MC Dev",
      title: siteTitle,
      description: siteDescription,
      images: ["/logo1.png"],
    },
    twitter: {
      card: "summary",
      title: siteTitle,
      description: siteDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    icons: {
      icon: [
        { url: "/icon", sizes: "32x32", type: "image/png" },
        { url: "/icon", sizes: "48x48", type: "image/png" },
      ],
      apple: "/logo1.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#070A1F" },
    { media: "(prefers-color-scheme: dark)", color: "#050712" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      className={`dark ${inter.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applique le mode clair / sombre avant l'affichage (pas de flash) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans">
        <LangProvider lang={lang}>
          <noscript>
            <style>{".reveal{opacity:1!important;transform:none!important}"}</style>
          </noscript>
          <JsonLd />
          <AnalyticsScripts />
          <div className="scroll-progress" aria-hidden />
          <SiteBackground />
          <SmoothScroll />
          <PageTransition />
          <MagneticButtons />
          {/* Transparent : le fond animé (fixe, derrière) reste visible */}
          <div className="min-h-screen flex flex-col text-foreground overflow-x-hidden w-full min-w-0">
            <Header />
            <main className="flex-1 pt-16 pb-[env(safe-area-inset-bottom)]">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
          </div>
        </LangProvider>
      </body>
    </html>
  );
}
