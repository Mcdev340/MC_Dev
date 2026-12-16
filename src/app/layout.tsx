import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";
import { JsonLd } from "@/components/seo/JsonLd";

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

const SITE_TITLE = "MC Dev – Votre business mérite d'être vu, trouvé et choisi";

const SITE_DESCRIPTION =
  "Sites web, applications mobiles, automatisation et intelligence artificielle : j'aide les entreprises, commerçants et entrepreneurs du Sénégal à gagner du temps et des clients grâce au numérique.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MC Dev – Sites web, applications et IA à Dakar | Moussa Kathieuness Corréa",
    template: "%s | MC Dev",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "MC Dev",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/logo1.png"],
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#1E3A8A",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">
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
      </body>
    </html>
  );
}
