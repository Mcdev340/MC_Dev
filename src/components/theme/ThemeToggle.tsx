"use client";

import { Icon } from "@/components/ui/Icon";
import { useLang } from "@/components/i18n/LangProvider";
import { THEME_STORAGE_KEY } from "@/lib/theme";

/** Bouton soleil / lune pour passer du mode clair au mode sombre. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useLang();

  const toggle = () => {
    const root = document.documentElement;
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      /* navigation privée : le choix vaut pour cette page seulement */
    }
  };

  // Les deux icônes sont rendues ; le CSS (classe « dark ») affiche la bonne,
  // ce qui évite tout décalage entre le rendu serveur et le navigateur.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("Changer de thème (clair / sombre)", "Toggle theme (light / dark)")}
      title={t("Mode clair / sombre", "Light / dark mode")}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-accent hover:text-accent ${className}`}
    >
      <Icon name="moon" className="h-[18px] w-[18px] dark:hidden" />
      <Icon name="sun" className="hidden h-[18px] w-[18px] text-gold dark:block" />
    </button>
  );
}
