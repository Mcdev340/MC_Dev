import { EMAIL, FACEBOOK_URL, LINKEDIN_URL, WHATSAPP_NUMBER } from "@/lib/constants";
import { tr, type Lang } from "@/lib/i18n";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * Données structurées (schema.org) lues par Google : qui est MC Dev, où,
 * comment le joindre. Elles décrivent ce qui est réellement sur le site.
 */

const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Profils publics. Le lien LinkedIn n'est ajouté qu'une fois le vrai profil renseigné dans constants.ts. */
const PROFILE_URLS = [FACEBOOK_URL, LINKEDIN_URL].filter((url) => !/linkedin\.com\/in\/?$/.test(url));

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Dakar",
  addressRegion: "Dakar",
  addressCountry: "SN",
};

/** Écrit le JSON dans une balise script, sans permettre de la refermer depuis le texte. */
function JsonLdScript({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Données du site entier : entreprise locale, fondateur et site web (dans le layout). */
export function JsonLd() {
  const business = {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo-512.png"),
    image: absoluteUrl("/opengraph-image"),
    description:
      "Sites web, applications mobiles, automatisation et intelligence artificielle pour les entreprises du Sénégal.",
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    address: ADDRESS,
    areaServed: { "@type": "Country", name: "Sénégal" },
    founder: { "@id": PERSON_ID },
    currenciesAccepted: "XOF",
    paymentAccepted: "Wave, Orange Money, virement bancaire",
    sameAs: PROFILE_URLS,
  };

  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Moussa Kathieuness Corréa",
    jobTitle: "Développeur web et mobile, spécialiste IA et automatisation",
    description:
      "Fondateur de MC Dev à Dakar : sites web, applications mobiles, automatisation et intelligence artificielle pour les entreprises du Sénégal.",
    url: absoluteUrl("/a-propos"),
    image: absoluteUrl("/profile.png"),
    address: ADDRESS,
    worksFor: { "@id": BUSINESS_ID },
    sameAs: PROFILE_URLS,
    knowsAbout: [
      "Développement web",
      "Développement mobile",
      "Next.js",
      "React",
      "Automatisation",
      "Intelligence artificielle",
      "Sites vitrines",
      "E-commerce",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: "Sites web, applications mobiles, automatisation et IA à Dakar.",
    inLanguage: "fr",
    publisher: { "@id": BUSINESS_ID },
  };

  return <JsonLdScript data={{ "@context": "https://schema.org", "@graph": [business, person, website] }} />;
}

export type Breadcrumb = { name: string; path: string };

/** Fil d'Ariane d'une page intérieure (Accueil › … › page), affiché par Google sous le titre. */
export function BreadcrumbJsonLd({ lang, trail }: { lang: Lang; trail: Breadcrumb[] }) {
  const items = [{ name: tr(lang)("Accueil", "Home"), path: "/" }, ...trail];
  return (
    <JsonLdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absoluteUrl(item.path),
        })),
      }}
    />
  );
}
