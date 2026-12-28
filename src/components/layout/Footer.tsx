import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import {
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  getLocation,
  getWhatsappMessages,
  whatsappLink,
} from "@/lib/constants";
import { Icon, type IconName } from "@/components/ui/Icon";
import { getProfile } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import { getLegalLinks, getNavItems } from "./navigation";
import { Wordmark } from "./Wordmark";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const LINK_CLASS = `inline-block rounded-md py-1 transition-colors hover:text-accent ${FOCUS_RING}`;

const EXTERNAL_LINK_PROPS = { target: "_blank", rel: "noopener noreferrer" } as const;

const SOCIAL_LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: LINKEDIN_URL, label: "LinkedIn", icon: "linkedin" },
  { href: FACEBOOK_URL, label: "Facebook", icon: "facebook" },
];

function FooterHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-sm font-semibold uppercase tracking-wide text-slate-900">
      {children}
    </h2>
  );
}

type ContactItemProps = {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

/** Une ligne de « Me joindre » : icône, petite étiquette, puis la valeur. */
function ContactItem({ icon, label, value, href, external = false }: ContactItemProps) {
  const content = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon name={icon} className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wide text-slate-500">{label}</span>
        <span className="block text-slate-700 [overflow-wrap:anywhere] transition-colors group-hover:text-accent">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) return <div className="flex items-center gap-3">{content}</div>;

  return (
    <a
      href={href}
      {...(external ? EXTERNAL_LINK_PROPS : {})}
      className={`group flex items-center gap-3 rounded-lg ${FOCUS_RING}`}
    >
      {content}
    </a>
  );
}

export async function Footer() {
  const { lang, t } = await getT();
  const footerNavItems = getNavItems(lang);
  const { expertise } = getProfile(lang);
  const legalLinks = getLegalLinks(lang);

  return (
    <footer className="relative border-t border-slate-200 bg-surface dark:border-white/5 dark:bg-[#03040c]">
      {/* Fin trait lumineux en haut du footer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cta/60 to-transparent" aria-hidden />
      {/* pb-24 : en bas de page, le bouton WhatsApp flottant tombe sous le contenu et ne cache plus les liens */}
      <div className="container-page space-y-10 pt-12 pb-24 text-[15px] text-slate-600">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Présentation */}
          <div className="col-span-2 max-w-sm space-y-5 lg:col-span-1">
            <Link
              href="/"
              className={`flex items-center gap-2 rounded-lg ${FOCUS_RING}`}
              aria-label={t("MC Dev – page principale", "MC Dev – home page")}
            >
              <span className="relative block h-12 w-12 overflow-hidden rounded-full dark:bg-white">
                <Image
                  src="/logo-192.png"
                  alt="MC Dev"
                  width={192}
                  height={192}
                  className="h-full w-full object-contain"
                  sizes="48px"
                />
              </span>
              <Wordmark withTagline size="lg" lang={lang} />
            </Link>
            <p className="leading-relaxed">
              {t(
                "Portfolio de Moussa Kathieuness Corréa, développeur full stack, mobile et spécialiste en IA et automatisation.",
                "Portfolio of Moussa Kathieuness Corréa, full stack and mobile developer, AI and automation specialist.",
              )}
            </p>
            <ul className="flex gap-3" aria-label={t("Réseaux sociaux", "Social media")}>
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    {...EXTERNAL_LINK_PROPS}
                    aria-label={t(`MC Dev sur ${social.label}`, `MC Dev on ${social.label}`)}
                    title={social.label}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/10 hover:text-accent motion-reduce:hover:translate-y-0 ${FOCUS_RING}`}
                  >
                    <Icon name={social.icon} className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu */}
          <nav className="space-y-3" aria-labelledby="footer-menu-title">
            <FooterHeading id="footer-menu-title">Menu</FooterHeading>
            <ul className="space-y-1">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Expertise */}
          <div className="space-y-3">
            <FooterHeading>{t("Expertise", "Expertise")}</FooterHeading>
            <ul className="space-y-1">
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
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <FooterHeading>{t("Me joindre", "Get in touch")}</FooterHeading>
            <ul className="space-y-4">
              <li>
                <ContactItem
                  icon="message"
                  label="WhatsApp"
                  value={PHONE_DISPLAY}
                  href={whatsappLink(getWhatsappMessages(lang).home)}
                  external
                />
              </li>
              <li>
                <ContactItem icon="mail" label={t("E-mail", "Email")} value={EMAIL} href={`mailto:${EMAIL}`} />
              </li>
              <li>
                <ContactItem icon="map-pin" label={t("Basé à", "Based in")} value={getLocation(lang)} />
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} MC Dev – Moussa Kathieuness Corréa.{" "}
            {t("Tous droits réservés.", "All rights reserved.")}
          </p>
          <nav aria-label={t("Informations légales", "Legal information")}>
            <ul className="flex flex-wrap gap-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 px-4 font-medium text-slate-600 transition hover:border-accent/40 hover:bg-accent/5 hover:text-accent ${FOCUS_RING}`}
                  >
                    <Icon name={link.icon} className="h-4 w-4" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
