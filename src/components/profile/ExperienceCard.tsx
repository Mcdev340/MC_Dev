import type { TimelineItem } from "@/data/profile";

/** Une expérience : l'entreprise, le poste, la période et ce qui a été construit. Le poste actuel est teinté. */
export function ExperienceCard({ item }: { item: TimelineItem }) {
  return (
    <article className={`panel panel-hover h-full p-5 sm:p-6 ${item.current ? "!border-accent/40 !bg-accent/10" : ""}`}>
      {item.period && (
        <p className={`mb-3 flex items-center gap-2 text-sm font-semibold ${item.current ? "text-accent" : "text-slate-500"}`}>
          {item.current && (
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-accent" />
            </span>
          )}
          {item.period}
        </p>
      )}
      <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">{item.company}</h3>
      <p className="mt-1 font-semibold text-accent">{item.role}</p>
      <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
    </article>
  );
}
