import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/whatsapp/WhatsAppFloat";
import { AnalyticsScripts } from "@/components/tracking/AnalyticsScripts";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Développeur Web Freelance – Sites vitrines premium orientés business",
  description:
    "Création de sites vitrines Next.js ultra performants pour PME, startups et entrepreneurs. Positionnement premium, conversion WhatsApp, méthode claire et résultats mesurables.",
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans">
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

