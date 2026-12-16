import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  lead: string;
  children?: ReactNode;
};

/** En-tête commun des pages intérieures. */
export function PageHeader({ eyebrow, title, lead, children }: PageHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container-page py-12 sm:py-16 md:py-20 max-w-4xl">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wider text-cta">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-5 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
          {lead}
        </p>
        {children && <div className="mt-8 flex flex-col sm:flex-row gap-3">{children}</div>}
      </div>
    </header>
  );
}
