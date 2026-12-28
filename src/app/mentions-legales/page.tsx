import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { EMAIL, PHONE_DISPLAY, WHATSAPP_NUMBER, getLocation } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import { LEGAL_TEXT_LINK, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

const PUBLISHER_NAME = "Moussa Kathieuness Corréa";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/mentions-legales",
    noindex: true,
    title: t("Mentions légales", "Legal notice"),
    description: t(
      "Mentions légales du site MC Dev : éditeur, hébergement chez Vercel et propriété intellectuelle des contenus.",
      "Legal notice for the MC Dev website: publisher, hosting by Vercel and intellectual property of the content.",
    ),
  });
}

export default async function MentionsLegalesPage() {
  const { lang, t } = await getT();

  const publisherRows: { label: string; value: ReactNode }[] = [
    { label: t("Éditeur", "Publisher"), value: `MC Dev – ${PUBLISHER_NAME}` },
    { label: t("Adresse", "Location"), value: getLocation(lang) },
    {
      label: t("E-mail", "Email"),
      value: (
        <a href={`mailto:${EMAIL}`} className={`${LEGAL_TEXT_LINK} [overflow-wrap:anywhere]`}>
          {EMAIL}
        </a>
      ),
    },
    {
      label: t("Téléphone", "Phone"),
      value: (
        <a href={`tel:+${WHATSAPP_NUMBER}`} className={LEGAL_TEXT_LINK}>
          {PHONE_DISPLAY}
        </a>
      ),
    },
    { label: t("Directeur de la publication", "Publication director"), value: PUBLISHER_NAME },
  ];

  return (
    <LegalPage
      lang={lang}
      t={t}
      href="/mentions-legales"
      icon="file-text"
      title={t(
        <>
          Mentions <span className="text-gradient">légales</span>
        </>,
        <>
          Legal <span className="text-gradient">notice</span>
        </>,
      )}
      lead={t(
        "Qui édite ce site, où il est hébergé et comment vous pouvez utiliser son contenu.",
        "Who publishes this website, where it is hosted and how you may use its content.",
      )}
    >
      <LegalSection icon="user" title={t("Éditeur du site", "Website publisher")}>
        <dl className="divide-y divide-slate-200">
          {publisherRows.map((row) => (
            <div key={row.label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium text-slate-500 sm:pt-0.5">{row.label}</dt>
              <dd className="text-slate-900">{row.value}</dd>
            </div>
          ))}
        </dl>
      </LegalSection>

      <LegalSection icon="globe" title={t("Hébergement", "Hosting")}>
        <p>
          {t(
            "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis –",
            "The website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States –",
          )}{" "}
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className={LEGAL_TEXT_LINK}>
            vercel.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection icon="book" title={t("Propriété intellectuelle", "Intellectual property")}>
        <p>
          {t(
            "Les textes, images et éléments graphiques de ce site sont la propriété de MC Dev, sauf mention contraire. Les captures des réalisations clients sont présentées avec leur accord. Toute reproduction sans autorisation est interdite.",
            "The texts, images and graphic elements of this website are the property of MC Dev, unless stated otherwise. Screenshots of client projects are shown with their consent. Any reproduction without permission is prohibited.",
          )}
        </p>
      </LegalSection>

      <LegalSection icon="shield" title={t("Données personnelles", "Personal data")}>
        <p>
          {t(
            "Pour savoir comment vos informations sont utilisées, consultez la",
            "To find out how your information is used, see the",
          )}{" "}
          <Link href="/politique-de-confidentialite" className={LEGAL_TEXT_LINK}>
            {t("politique de confidentialité", "privacy policy")}
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
