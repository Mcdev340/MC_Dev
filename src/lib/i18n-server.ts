import { cookies } from "next/headers";
import { DEFAULT_LANG, LANG_COOKIE, isLang, tr, type Lang } from "./i18n";

/** Langue choisie par le visiteur (cookie), côté serveur. */
export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : DEFAULT_LANG;
}

/** Raccourci : la langue et son sélecteur de traduction. */
export async function getT() {
  const lang = await getLang();
  return { lang, t: tr(lang) };
}
