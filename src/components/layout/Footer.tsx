import Link from "next/link";
import Image from "next/image";
import { EMAIL, FACEBOOK_URL, LINKEDIN_URL, getLocation } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { getServices } from "@/data/services";
import { getT } from "@/lib/i18n-server";
import { getNavItems } from "./navigation";
import { Wordmark } from "./Wordmark";

const LINK_CLASS = "hover:text-accent transition";

/** Pages présentes dans le menu principal mais pas dans le menu du footer. */
const FOOTER_HIDDEN_HREFS = new Set(["/tarifs", "/faq"]);

export async function Footer() {
  const { lang, t } = await getT();
  const footerNavItems = getNavItems(lang).filter((item) => !FOOTER_HIDDEN_HREFS.has(item.href));
  const services = getServices(lang);

  return (
    <footer className="border-t border-slate-200 bg-surface">
      <div className="container-page py-12 space-y-10 text-[15px] text-slate-600">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Présentation */}
          <div className="space-y-4 max-w-sm">
            <Link href="/" className="flex items-center gap-2" aria-label={t("MC Dev – page principale", "MC Dev – home page")}>
              <span className="relative h-12 w-12 block overflow-hidden rounded-full dark:bg-white">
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
              <Wordmark withTagline size="lg" lang={lang} />
            </Link>
            <p>
              {t(
                "Des outils numériques simples qui font gagner du temps et des clients, avec un interlocuteur qui reste là après la livraison.",
                "Simple digital tools that save you time and win you customers, with one point of contact who stays around after delivery.",
              )}
            </p>
            <p className="flex items-center gap-2 text-slate-500">
              <Icon name="map-pin" className="h-4 w-4" />
              {getLocation(lang)}
            </p>
          </div>

          {/* Menu */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              Menu
            </p>
            <ul className="space-y-2">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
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
              {t("Me joindre", "Get in touch")}
            </p>
            <ul className="space-y-3">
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
            © {new Date().getFullYear()} MC Dev – Moussa Kathieuness Corréa.{" "}
            {t("Tous droits réservés.", "All rights reserved.")}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className={LINK_CLASS}>
              {t("Mentions légales", "Legal notice")}
            </Link>
            <Link href="/politique-de-confidentialite" className={LINK_CLASS}>
              {t("Politique de confidentialité", "Privacy policy")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
