/**
 * Bandeau qui défile sans fin (liste doublée, décalée de 50 %).
 * Se met en pause au survol. Avec « réduire les animations », la liste
 * s'affiche simplement sur plusieurs lignes.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
      <ul
        aria-label={label}
        className="flex w-max gap-3 sm:gap-4 motion-safe:animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
      >
        {[...items, ...items].map((item, i) => {
          const duplicate = i >= items.length;
          return (
            <li
              key={`${item}-${i}`}
              aria-hidden={duplicate || undefined}
              className={`flex shrink-0 items-center gap-3 rounded-full border border-slate-200 bg-surface/60 px-5 py-2.5 font-display text-sm font-semibold text-slate-700 backdrop-blur sm:text-base dark:border-white/10 ${
                duplicate ? "motion-reduce:hidden" : ""
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cta to-neon" aria-hidden />
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
