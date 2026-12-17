import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";
import { JsonLd } from "@/components/seo/JsonLd";
import { LangProvider } from "@/components/i18n/LangProvider";
import { getLang } from "@/lib/i18n-server";
import { tr } from "@/lib/i18n";
import { THEME_INIT_SCRIPT } from "@/lib/theme";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const t = tr(lang);
  const siteTitle = t(
    "MC Dev – Votre business mérite d'être vu, trouvé et choisi",
    "MC Dev – Your business deserves to be seen, found and chosen",
  );
  const siteDescription = t(
    "Sites web, applications mobiles, automatisation et intelligence artificielle : j'aide les entreprises, commerçants et entrepreneurs du Sénégal à gagner du temps et des clients grâce au numérique.",
    "Websites, mobile apps, automation and artificial intelligence: I help businesses, shop owners and entrepreneurs in Senegal save time and win customers with digital tools.",
  );

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t(
        "MC Dev – Sites web, applications et IA à Dakar | Moussa Kathieuness Corréa",
        "MC Dev – Websites, apps and AI in Dakar | Moussa Kathieuness Corréa",
      ),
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
    { media: "(prefers-color-scheme: light)", color: "#1E3A8A" },
    { media: "(prefers-color-scheme: dark)", color: "#080D1A" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${jakarta.variable}`}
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
          <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden w-full min-w-0">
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
