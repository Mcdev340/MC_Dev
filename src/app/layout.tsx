import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";
import { JsonLd } from "@/components/seo/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans"
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Consultant en solutions digitales & performance | Moussa Corréa",
    template: "%s | Moussa Corréa",
  },
  description:
    "Moussa Corréa – Consultant en solutions digitales & performance à Dakar (Sénégal). Sites vitrines, applications web, automatisation et solutions digitales pour PME et entrepreneurs. Réponse sous 24-48h.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "MC Dev",
    title: "Moussa Corréa – Consultant en solutions digitales & performance",
    description:
      "Consultant en solutions digitales & performance à Dakar. Sites vitrines Next.js, applications web React/Django, automatisation pour PME au Sénégal.",
    images: ["/logo1.png"],
  },
  twitter: {
    card: "summary",
    title: "Moussa Corréa – Consultant en solutions digitales & performance",
    description:
      "Consultant en solutions digitales & performance à Dakar. Sites vitrines, applications web et solutions digitales pour PME au Sénégal.",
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
      { url: "/logo1.png", sizes: "32x32", type: "image/png" },
      { url: "/logo1.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/logo1.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover"
};

const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('mcdev-theme');
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd />
        <AnalyticsScripts />
        <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden w-full min-w-0">
          <Header />
          <main className="flex-1 pt-14 sm:pt-16 pb-[env(safe-area-inset-bottom)]">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </body>
    </html>
  );
}

