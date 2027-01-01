import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./motion.css";
import { ReactNode } from "react";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";
import { ConsentBanner } from "@/components/tracking/ConsentBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { LangProvider } from "@/components/i18n/LangProvider";
import { getLang } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getSiteDescription, getSiteTitle, ogLocale } from "@/lib/seo";
import { SiteBackground } from "@/components/background/SiteBackground";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/motion/PageTransition";
import { MagneticButtons } from "@/components/motion/MagneticButtons";

/*
 * Archivo, police variable (graisse et largeur) : un seul fichier pour tout le
 * site. Largeur normale pour le texte, élargie pour les titres, et animée dans
 * l'accroche de l'accueil. Hébergée ici : le build ne dépend plus de Google.
 */
const archivo = localFont({
  src: "../fonts/archivo-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

/**
 * Métadonnées par défaut. Chaque page donne les siennes avec pageMetadata()
 * (lib/seo.ts) ; l'image de partage vient de app/opengraph-image.tsx.
 */
export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = tr(lang);
  const siteTitle = getSiteTitle(t);
  const siteDescription = getSiteDescription(t);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: siteTitle,
      template: `%s | ${SITE_NAME}`,
    },
    description: siteDescription,
    openGraph: {
      type: "website",
      locale: ogLocale(lang),
      siteName: SITE_NAME,
      title: siteTitle,
      description: siteDescription,
    },
    twitter: {
      card: "summary_large_image",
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
      apple: "/logo-192.png",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#050A16" },
    { media: "(prefers-color-scheme: dark)", color: "#050810" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`dark ${archivo.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Applique le mode clair / sombre avant l'affichage (pas de flash) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans">
        <LangProvider lang={lang}>
          <noscript>
            <style>{".reveal{opacity:1!important;transform:none!important}.kt__w{transform:none!important}"}</style>
          </noscript>
          <JsonLd />
          <AnalyticsScripts />
          <div className="scroll-progress" aria-hidden />
          <SiteBackground />
          <SmoothScroll />
          <PageTransition />
          <MagneticButtons />
          <ConsentBanner />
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
