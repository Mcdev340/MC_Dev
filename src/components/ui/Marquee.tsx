/**
 * Bandeau de texte qui défile sans fin (liste doublée, décalée de 50 %).
 * Se met en pause au survol. Avec « réduire les animations », la liste
 * s'affiche simplement sur plusieurs lignes.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        aria-label={label}
        className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
      >
        {[...items, ...items].map((item, i) => {
          const duplicate = i >= items.length;
          return (
            <li
              key={`${item}-${i}`}
              aria-hidden={duplicate || undefined}
              className={`shrink-0 pr-10 font-display text-lg font-semibold text-slate-500 ${duplicate ? "motion-reduce:hidden" : ""}`}
            >
              {item}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
