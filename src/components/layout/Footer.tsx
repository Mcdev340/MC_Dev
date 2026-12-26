import Link from "next/link";
import Image from "next/image";
import { EMAIL, FACEBOOK_URL, LINKEDIN_URL, getLocation } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { getProfile } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import { getNavItems } from "./navigation";
import { Wordmark } from "./Wordmark";

const LINK_CLASS = "hover:text-accent transition";

export async function Footer() {
  const { lang, t } = await getT();
  const footerNavItems = getNavItems(lang);
  const { expertise } = getProfile(lang);

  return (
    <footer className="relative border-t border-slate-200 bg-surface dark:border-white/5 dark:bg-[#03040c]">
      {/* Fin trait lumineux en haut du footer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cta/60 to-transparent" aria-hidden />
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
                "Portfolio de Moussa Kathieuness Corréa, développeur full stack, mobile et spécialiste en IA et automatisation.",
                "Portfolio of Moussa Kathieuness Corréa, full stack and mobile developer, AI and automation specialist.",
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

          {/* Expertise */}
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-900">
              {t("Expertise", "Expertise")}
            </p>
            <ul className="space-y-2">
              {expertise.map((item) => (
                <li key={item.number}>
                  <Link href="/competences" className={LINK_CLASS}>
                    {item.title}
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
