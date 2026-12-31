"use client";

import { usePathname } from "next/navigation";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/components/i18n/LangProvider";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function getMessageForPath(
  pathname: string,
  messages: ReturnType<typeof getWhatsappMessages>,
): string {
  if (pathname.startsWith("/contact")) return messages.contact;
  return messages.home;
}

/** Bouton WhatsApp flottant, visible sur toutes les pages. */
export function WhatsAppFloat() {
  const pathname = usePathname() ?? "/";
  const { lang } = useLang();
  const href = whatsappLink(getMessageForPath(pathname, getWhatsappMessages(lang)));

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
      aria-label={getCta(lang).whatsapp}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 sm:px-5 sm:py-3 text-sm font-semibold text-[#052e16] shadow-lift min-h-[52px] min-w-[52px] justify-center touch-manipulation transition-transform duration-300 hover:scale-105 animate-wa-pulse"
      data-tracking="whatsapp-float-click"
    >
      <Icon name="message" className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
