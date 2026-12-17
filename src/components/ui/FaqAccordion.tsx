import type { FaqItem } from "@/data/faq";

/**
 * Accordéon de questions, en HTML natif (details/summary) :
 * accessible au clavier et fonctionnel sans JavaScript.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-surface">
      {items.map((item) => (
        <details key={item.id} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="mt-3 font-medium text-slate-800 leading-relaxed">{item.answer}</p>
          {item.details && (
            <ul className="mt-2 space-y-1.5 text-slate-600 leading-relaxed">
              {item.details.map((detail) => (
                <li key={detail} className="flex gap-2">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-success" aria-hidden />
                  {detail}
                </li>
              ))}
            </ul>
          )}
        </details>
      ))}
    </div>
  );
}
