import type { Lang } from "@/lib/i18n";

type WordmarkProps = {
  /** Affiche la ligne « Web · Mobile · IA » sous le nom. */
  withTagline?: boolean;
  size?: "md" | "lg";
  /** « light » pour un fond sombre (menu mobile). */
  tone?: "dark" | "light";
  lang?: Lang;
  /** Classes en plus pour la ligne « Web · Mobile · IA » (ex. la cacher sur très petit écran). */
  taglineClassName?: string;
};

const NAME_SIZE = {
  md: "text-lg sm:text-xl",
  lg: "text-2xl",
} as const;

const TAGLINE_ITEMS = {
  fr: ["Web", "Mobile", "IA"],
  en: ["Web", "Mobile", "AI"],
} as const;

/**
 * Logotype texte de MC Dev : « MC » en bleu nuit, « Dev » en bleu clair,
 * comme sur le logo.
 */
export function Wordmark({ withTagline = false, size = "md", tone = "dark", lang = "fr", taglineClassName = "" }: WordmarkProps) {
  const light = tone === "light";
  return (
    <span className="flex flex-col justify-center leading-none min-w-0">
      <span className={`font-display font-extrabold tracking-tight ${NAME_SIZE[size]}`}>
        <span className={light ? "text-white" : "text-accent"}>MC</span>{" "}
        <span className={light ? "text-cyan-300" : "text-violet-600 dark:text-violet-400"}>Dev</span>
      </span>
      {withTagline && (
        <span
          className={`mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
            light ? "text-blue-200/70" : "text-slate-500"
          } ${taglineClassName}`}
        >
          {TAGLINE_ITEMS[lang].map((item, i) => (
            <span key={item} className="flex items-center gap-1.5">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-cta" aria-hidden />}
              {item}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
