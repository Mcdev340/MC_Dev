import Link from "next/link";
import Image from "next/image";
import {
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  LOCATION,
  WHATSAPP_MESSAGES,
  whatsappLink,
} from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/data/services";
import { NAV_ITEMS } from "./navigation";

const LINK_CLASS = "hover:text-accent transition";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page py-12 space-y-10 text-[15px] text-slate-600">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Présentation */}
          <div className="space-y-4 max-w-sm">
            <Link href="/" className="flex items-center gap-2" aria-label="MC Dev – page principale">
              <span className="relative h-12 w-12 block overflow-hidden rounded-full">
                <Image
                  src="/logo1.png"
                  alt="MC Dev"
                  width={224}
                  height={224}
                  quality={100}
                  unoptimized
                  className="h-full w-full object-contain"
                  sizes="48px"
                />
              </span>
              <span className="font-display text-lg font-bold text-accent">MC Dev</span>
            </Link>
            <p>
              Des outils numériques simples qui font gagner du temps et des
              clients, avec un interlocuteur qui reste là après la livraison.
            </p>
            <p className="flex items-center gap-2 text-slate-500">
              <Icon name="map-pin" className="h-4 w-4" />
              {LOCATION}
            </p>
          </div>

          {/* Menu */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Menu
            </p>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={LINK_CLASS}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Services
            </p>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={LINK_CLASS}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Me joindre
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.home)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK_CLASS} flex items-center gap-2`}
                >
                  <Icon name="message" className="h-[18px] w-[18px] text-[#25D366]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={`${LINK_CLASS} flex items-center gap-2 break-all`}>
                  <Icon name="mail" className="h-[18px] w-[18px] shrink-0" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK_CLASS} flex items-center gap-2`}
                >
                  <Icon name="linkedin" className="h-[18px] w-[18px]" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${LINK_CLASS} flex items-center gap-2`}
                >
                  <Icon name="facebook" className="h-[18px] w-[18px]" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} MC Dev – Moussa Kathieuness Corréa. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className={LINK_CLASS}>
              Mentions légales
            </Link>
            <Link href="/politique-de-confidentialite" className={LINK_CLASS}>
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
