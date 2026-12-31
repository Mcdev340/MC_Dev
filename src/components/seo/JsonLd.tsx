import { EMAIL, FACEBOOK_URL, LINKEDIN_URL, WHATSAPP_NUMBER } from "@/lib/constants";
import { tr, type Lang } from "@/lib/i18n";
import { realProfileUrl } from "@/lib/profiles";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

/**
 * Données structurées (schema.org) lues par Google : qui est Moussa, où,
 * comment le joindre. Elles décrivent ce qui est réellement sur le site.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Profils publics. Le lien LinkedIn n'est ajouté qu'une fois le vrai profil renseigné dans constants.ts. */
const PROFILE_URLS = [FACEBOOK_URL, LINKEDIN_URL].filter((url) => realProfileUrl(url));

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

/** Données du site entier : le développeur et son portfolio (dans le layout). */
export function JsonLd() {
  const person = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Moussa Kathieuness Corréa",
    jobTitle: "Développeur full stack et mobile, spécialiste IA et automatisation",
    description:
      "Développeur full stack et mobile à Dakar, spécialiste en intelligence artificielle et automatisation : applications web, mobiles et solutions d'IA.",
    url: absoluteUrl("/a-propos"),
    image: absoluteUrl("/profile.png"),
    telephone: `+${WHATSAPP_NUMBER}`,
    email: EMAIL,
    address: ADDRESS,
    areaServed: { "@type": "Country", name: "Sénégal" },
    sameAs: PROFILE_URLS,
    knowsAbout: [
      "Développement web",
      "Développement mobile",
      "Next.js",
      "React",
      "TypeScript",
      "Django",
      "Flutter",
      "Intelligence artificielle",
      "Automatisation",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: "Portfolio de Moussa Kathieuness Corréa, développeur full stack, mobile et IA à Dakar.",
    inLanguage: "fr",
    publisher: { "@id": PERSON_ID },
  };

  return <JsonLdScript data={{ "@context": "https://schema.org", "@graph": [person, website] }} />;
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
