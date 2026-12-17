import type { ReactNode } from "react";

/** « https://www.optimaia.sn/ » → « optimaia.sn » ; null si pas de lien valide. */
export function displayDomain(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

type BrowserFrameProps = {
  /** Texte de la barre d'adresse (nom de domaine ou libellé). */
  address: string;
  children: ReactNode;
  className?: string;
};

/** Barre de navigateur décorative au-dessus d'une capture d'écran. */
export function BrowserFrame({ address, children, className = "" }: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-2.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 min-w-0 flex-1 truncate rounded-md bg-surface px-3 py-1 text-[11px] text-slate-400 ring-1 ring-slate-200">
          {address}
        </span>
      </div>
      {children}
    </div>
  );
}
