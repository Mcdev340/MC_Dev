import type { Metadata } from "next";
import type { Lang, Translator } from "./i18n";
import { SITE_NAME } from "./site";

/** Titre par défaut : page d'accueil et pages sans titre propre. */
export function getSiteTitle(t: Translator): string {
  return t(
    "Moussa Kathieuness Corréa – Développeur Full Stack, Mobile & IA",
    "Moussa Kathieuness Corréa – Full Stack, Mobile & AI Developer",
  );
}

/** Description par défaut : page d'accueil et pages sans description propre. */
export function getSiteDescription(t: Translator): string {
  return t(
    "Portfolio de Moussa Kathieuness Corréa, développeur full stack et mobile à Dakar, spécialiste en intelligence artificielle et automatisation. Projets, parcours et contact.",
    "Portfolio of Moussa Kathieuness Corréa, full stack and mobile developer in Dakar, specialised in artificial intelligence and automation. Projects, journey and contact.",
  );
}

/**
 * Image de partage du site, servie par app/opengraph-image.tsx (mêmes dimensions
 * et même texte alternatif). Indiquée sur chaque page : sans elle, les pages qui
 * définissent leur propre aperçu perdraient l'image de la mise en page.
 */
export type ShareImage = { url: string; width: number; height: number; alt: string };

const SITE_SHARE_IMAGE: ShareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "MC Dev – Sites web, applications et IA à Dakar",
};

export function ogLocale(lang: Lang): string {
  return lang === "en" ? "en_US" : "fr_FR";
}

type PageMetadataInput = {
  lang: Lang;
  /** Titre de la page, sans la marque : « | MC Dev » est ajouté automatiquement. */
  title: string;
  description: string;
  /** Adresse de la page, ex. « /portfolio » : sert d'URL canonique et d'adresse de partage. */
  path: string;
  /** Titre complet, affiché tel quel (page d'accueil). */
  absoluteTitle?: boolean;
  /** Image de partage propre à la page ; sinon celle du site (SITE_SHARE_IMAGE). */
  image?: ShareImage;
  /** Page à garder hors des résultats de recherche (pages légales). */
  noindex?: boolean;
};

/**
 * Métadonnées d'une page : titre, description, URL canonique et aperçu de
 * partage (WhatsApp, Facebook, LinkedIn…) propres à cette page.
 */
export function pageMetadata({
  lang,
  title,
  description,
  path,
  absoluteTitle = false,
  image,
  noindex = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [image ?? SITE_SHARE_IMAGE];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: ogLocale(lang),
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
