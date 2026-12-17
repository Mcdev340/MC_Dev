"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_LANG, tr, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>(DEFAULT_LANG);

/** Transmet la langue choisie (lue côté serveur) aux composants client. */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Langue courante et sélecteur de traduction, dans un composant client. */
export function useLang() {
  const lang = useContext(LangContext);
  return { lang, t: tr(lang) };
}
