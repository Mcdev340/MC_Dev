import type { Saving } from "@/data/pricing";
import { Icon } from "./Icon";

/** « Économisez … » sur un pack, avec ce par rapport à quoi on économise. */
export function SavingBadge({
  saving,
  inverted = false,
  className = "",
}: {
  saving: Saving;
  /** Sur fond bleu nuit (offre mise en avant). */
  inverted?: boolean;
  className?: string;
}) {
  const badge = inverted
    ? "bg-gold/15 text-gold ring-1 ring-gold/50"
    : "bg-success/10 text-emerald-800 dark:text-emerald-300";
  return (
    <div className={className}>
      <p className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold ${badge}`}>
        <Icon name="sparkles" className="h-4 w-4" />
        {saving.label}
      </p>
      <p className={`mt-1.5 text-xs leading-snug ${inverted ? "text-blue-100" : "text-slate-500"}`}>
        {saving.note}
      </p>
    </div>
  );
}
