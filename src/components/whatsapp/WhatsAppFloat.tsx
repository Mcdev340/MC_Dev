"use client";

import { usePathname } from "next/navigation";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getMessageForPath(pathname: string): string {
  if (pathname.startsWith("/contact")) return WHATSAPP_MESSAGES.contact;
  return WHATSAPP_MESSAGES.home;
}

/** Bouton WhatsApp flottant, visible sur toutes les pages. */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const href = whatsappLink(getMessageForPath(pathname));

  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Contact");
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={CTA.whatsapp}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 sm:px-5 sm:py-3 text-sm font-semibold text-white shadow-lift min-h-[52px] min-w-[52px] justify-center touch-manipulation transition-transform duration-300 hover:scale-105 animate-wa-pulse"
      data-tracking="whatsapp-float-click"
    >
      <Icon name="message" className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
