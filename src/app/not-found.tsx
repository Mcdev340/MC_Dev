import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t("Page introuvable", "Page not found"),
    robots: { index: false, follow: true },
  };
}

/** Page affichée pour une adresse qui n'existe pas (erreur 404). */
export default async function NotFound() {
  const { lang, t } = await getT();
  const links = [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: t("Réalisations", "Work") },
    { href: "/tarifs", label: t("Tarifs", "Pricing") },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <section className="section">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-display text-7xl font-extrabold text-accent/20 sm:text-8xl" aria-hidden>
            404
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t("Cette page n'existe pas", "This page doesn't exist")}
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            {t(
              "Le lien est peut-être ancien ou mal recopié. Voici de quoi retrouver votre chemin.",
              "The link may be old or mistyped. Here is how to find your way back.",
            )}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="btn-primary">
              <Icon name="home" className="h-5 w-5" />
              {t("Retour à l'accueil", "Back to the home page")}
            </Link>
            <a
              href={whatsappLink(getWhatsappMessages(lang).home)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Icon name="message" className="h-5 w-5" />
              {getCta(lang).whatsapp}
            </a>
          </div>

          <nav aria-label={t("Pages principales", "Main pages")} className="mt-10 border-t border-slate-200 pt-6">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-1 text-accent hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
