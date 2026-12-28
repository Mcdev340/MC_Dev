import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { getLegalLinks } from "@/components/layout/navigation";
import type { Lang, Translator } from "@/lib/i18n";

/** Lien dans le texte des pages légales. */
export const LEGAL_TEXT_LINK =
  "font-medium text-accent underline underline-offset-2 hover:decoration-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

type LegalPageProps = {
  lang: Lang;
  t: Translator;
  /** Adresse de la page affichée, pour la marquer dans le sélecteur. */
  href: string;
  icon: IconName;
  /** Titre ; mettre la fin en `text-gradient` pour la faire ressortir. */
  title: ReactNode;
  lead: string;
  children: ReactNode;
};

/** Sélecteur entre les deux pages légales, posé dans le haut de page bleu. */
function LegalSwitcher({ lang, t, href }: { lang: Lang; t: Translator; href: string }) {
  return (
    <nav aria-label={t("Pages légales", "Legal pages")}>
      <ul className="flex flex-wrap justify-center gap-2">
        {getLegalLinks(lang).map((link) => {
          const isCurrent = link.href === href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-800 ${
                  isCurrent
                    ? "bg-white text-blue-900 shadow-soft"
                    : "text-blue-50 ring-1 ring-white/30 hover:bg-white/10 hover:ring-white/60"
                }`}
              >
                <Icon name={link.icon} className={`h-4 w-4 ${isCurrent ? "" : "text-neon"}`} />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Mise en page commune aux mentions légales et à la politique de confidentialité. */
export function LegalPage({ lang, t, href, icon, title, lead, children }: LegalPageProps) {
  return (
    <>
      <PageHero icon={icon} eyebrow={t("Informations légales", "Legal information")} title={title} lead={lead}>
        <LegalSwitcher lang={lang} t={t} href={href} />
      </PageHero>
      <div className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-5">{children}</div>
      </div>
    </>
  );
}

/** Une partie de page légale : carte avec icône et titre. */
export function LegalSection({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <section className="card space-y-4 p-6 sm:p-8">
      <h2 className="flex items-center gap-3 font-display text-xl font-bold text-slate-900">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {title}
      </h2>
      <div className="space-y-3 leading-relaxed text-slate-700">{children}</div>
    </section>
  );
}
