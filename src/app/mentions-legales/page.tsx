import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, PHONE_DISPLAY, getLocation } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t("Mentions légales", "Legal notice"),
    robots: { index: false, follow: true },
  };
}

export default async function MentionsLegalesPage() {
  const { lang, t } = await getT();

  return (
    <article className="container-page max-w-3xl py-12 sm:py-16 space-y-8 text-slate-700 leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {t("Mentions légales", "Legal notice")}
      </h1>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Éditeur du site", "Website publisher")}
        </h2>
        <p>
          MC Dev – Moussa Kathieuness Corréa
          <br />
          {getLocation(lang)}
          <br />
          {t("E-mail :", "Email:")}{" "}
          <a href={`mailto:${EMAIL}`} className="text-accent underline">
            {EMAIL}
          </a>
          <br />
          {t("Téléphone :", "Phone:")} {PHONE_DISPLAY}
        </p>
        <p>
          {t(
            "Directeur de la publication : Moussa Kathieuness Corréa.",
            "Publication director: Moussa Kathieuness Corréa.",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">{t("Hébergement", "Hosting")}</h2>
        <p>
          {t(
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis – vercel.com.",
            "The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States – vercel.com.",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Propriété intellectuelle", "Intellectual property")}
        </h2>
        <p>
          {t(
            "Les textes, images et éléments graphiques de ce site sont la propriété de MC Dev, sauf mention contraire. Les captures des réalisations clients sont présentées avec leur accord. Toute reproduction sans autorisation est interdite.",
            "The texts, images and graphic elements of this website are the property of MC Dev, unless stated otherwise. Screenshots of client projects are shown with their consent. Any reproduction without permission is prohibited.",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Données personnelles", "Personal data")}
        </h2>
        <p>
          {t(
            "Pour savoir comment vos informations sont utilisées, consultez la",
            "To find out how your information is used, see the",
          )}{" "}
          <Link href="/politique-de-confidentialite" className="text-accent underline">
            {t("politique de confidentialité", "privacy policy")}
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
