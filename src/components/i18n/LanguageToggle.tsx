"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { LANG_COOKIE, type Lang } from "@/lib/i18n";
import { useLang } from "./LangProvider";

const ONE_YEAR_S = 60 * 60 * 24 * 365;

/** Bouton FR / EN : enregistre la langue dans un cookie et recharge la page traduite. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, t } = useLang();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const next: Lang = lang === "fr" ? "en" : "fr";

  const switchLang = () => {
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=${ONE_YEAR_S}; samesite=lax`;
    document.documentElement.lang = next;
    startTransition(() => router.refresh());
  };

  return (
    <button
      type="button"
      onClick={switchLang}
      disabled={pending}
      aria-label={t("Switch to English", "Passer en français")}
      title={t("Switch to English", "Passer en français")}
      className={`inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 px-2.5 sm:px-3 text-sm font-semibold text-slate-700 transition hover:border-accent hover:text-accent disabled:opacity-60 ${className}`}
    >
      <Icon name="globe" className={`h-[18px] w-[18px] ${pending ? "motion-safe:animate-spin" : ""}`} />
      <span aria-hidden className="sm:hidden">{lang.toUpperCase()}</span>
      <span aria-hidden className="hidden sm:inline">
        <span className={lang === "fr" ? "text-accent" : "text-slate-400"}>FR</span>
        <span className="mx-0.5 text-slate-300">/</span>
        <span className={lang === "en" ? "text-accent" : "text-slate-400"}>EN</span>
      </span>
    </button>
  );
}
