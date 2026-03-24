"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_MESSAGES, WHATSAPP_NUMBER } from "@/lib/constants";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getMessageForPath(pathname: string): string {
  if (pathname.startsWith("/services")) return WHATSAPP_MESSAGES.services;
  if (pathname.startsWith("/tarifs")) return WHATSAPP_MESSAGES.tarifs;
  if (pathname.startsWith("/portfolio")) return WHATSAPP_MESSAGES.portfolio;
  if (pathname.startsWith("/processus")) return WHATSAPP_MESSAGES.processus;
  if (pathname.startsWith("/contact")) return WHATSAPP_MESSAGES.contact;
  return WHATSAPP_MESSAGES.home;
}

export function WhatsAppFloat() {
  const pathname = usePathname();

  if (pathname === "/contact") {
    return null;
  }

  const message = encodeURIComponent(getMessageForPath(pathname));
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  const handleWhatsAppClick = () => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Contact");
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleWhatsAppClick}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full bg-background/95 border border-accent px-4 py-3 sm:px-5 text-sm font-semibold text-white/90 shadow-soft min-h-[44px] touch-manipulation transition-transform duration-300 hover:scale-105 hover:bg-accent-soft/15"
      data-tracking="whatsapp-float-click"
    >
      <span className="h-6 w-6 rounded-full bg-[#25D366] flex items-center justify-center text-base">
        {/* Icône simple style bulle de chat */}
        💬
      </span>
      <span className="hidden sm:inline">Discuter sur WhatsApp</span>
    </a>
  );
}
