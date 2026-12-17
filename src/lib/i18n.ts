/**
 * Langues du site. Le français est la langue par défaut ; l'anglais est
 * choisi avec le bouton FR / EN de l'en-tête (cookie « lang »).
 */
export const LANGS = ["fr", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "fr";
export const LANG_COOKIE = "lang";

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

/**
 * Sélecteur de traduction : `const t = tr(lang)` puis `t("Bonjour", "Hello")`.
 * Fonctionne pour du texte comme pour du JSX.
 */
export function tr(lang: Lang) {
  return <T,>(fr: T, en: T): T => (lang === "en" ? en : fr);
}

/** Type du sélecteur renvoyé par tr(), à passer aux sous-composants. */
export type Translator = ReturnType<typeof tr>;
