import type { Metadata } from "next";
import { faqItems, type FaqItem } from "@/data/faq";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "FAQ – Vos questions avant de travailler ensemble",
  description:
    "Propriété du site, délais, paiement par Wave ou Orange Money, frais après la livraison, assistant WhatsApp en wolof : les réponses claires avant de lancer votre projet.",
};

/** Les questions rangées par thème (les textes restent dans data/faq.ts). */
const FAQ_GROUPS: { id: string; title: string; icon: IconName; ids: string[] }[] = [
  {
    id: "votre-site",
    title: "Votre site",
    icon: "shield",
    ids: ["propriete", "modifier", "contenu"],
  },
  {
    id: "delais-budget",
    title: "Délais et budget",
    icon: "wallet",
    ids: ["delais", "paiement", "frais"],
  },
  {
    id: "suivi-ia",
    title: "Suivi et assistant IA",
    icon: "bot",
    ids: ["probleme", "wolof"],
  },
];

const groups = FAQ_GROUPS.map((group) => ({
  ...group,
  items: group.ids
    .map((id) => faqItems.find((item) => item.id === id))
    .filter((item): item is FaqItem => Boolean(item)),
}));

const highlights: { icon: IconName; label: string }[] = [
  { icon: "clock", label: "Réponse sous 24 h" },
  { icon: "file-text", label: "Devis gratuit" },
  { icon: "shield", label: "Le site est à vous" },
];

/** Une question : carte qui s'ouvre (details/summary, fonctionne sans JavaScript). */
function FaqQuestion({ item, number }: { item: FaqItem; number: number }) {
  return (
    <details
      id={item.id}
      className="group scroll-mt-24 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-accent/30 hover:shadow-md open:border-accent/30 open:shadow-lift"
    >
      <summary className="flex cursor-pointer list-none items-start gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-display text-sm font-bold text-slate-500 transition-colors group-open:bg-accent group-open:text-white"
          aria-hidden
        >
          {String(number).padStart(2, "0")}
        </span>
        <span className="flex-1 pt-0.5 font-display text-base sm:text-lg font-semibold leading-snug text-slate-900">
          {item.question}
        </span>
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-all duration-300 group-open:rotate-45 group-open:bg-cta group-open:text-white"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </summary>
      <div className="px-5 pb-6 sm:px-6 sm:pl-[4.5rem] motion-safe:group-open:animate-fade-up">
        <p className="border-l-2 border-gold pl-4 text-slate-600 leading-relaxed">
          {item.answer}
        </p>
      </div>
    </details>
  );
}

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  // Numéro de chaque question, continu d'un thème à l'autre (01 à 08).
  let previousCount = 0;
  const numberedGroups = groups.map((group) => {
    const start = previousCount;
    previousCount += group.items.length;
    return { ...group, start };
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Haut de page bleu nuit, comme l'accueil */}
      <section className="hero-gradient relative overflow-hidden text-white">
        {/* Halos décoratifs */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl motion-safe:animate-glow" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" aria-hidden />

        <div className="container-page relative max-w-4xl py-14 sm:py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20 motion-safe:animate-fade-up">
            <Icon name="help-circle" className="h-4 w-4 text-gold" />
            FAQ · {faqItems.length} questions fréquentes
          </p>
          <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
            Vos questions, mes{" "}
            <span className="text-gold">réponses claires.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            Avant de vous lancer, vous voulez être rassuré : à qui appartient le
            site, combien ça coûte vraiment, et si je serai encore là après.
            Voici les réponses.
          </p>

          {/* Accès direct aux thèmes */}
          <nav
            aria-label="Thèmes de la FAQ"
            className="mt-8 flex flex-wrap justify-center gap-2 motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]"
          >
            {groups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-accent shadow-soft transition hover:-translate-y-0.5 hover:bg-gold hover:text-slate-900"
              >
                <Icon name={group.icon} className="h-4 w-4" />
                {group.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. Engagements */}
      <section aria-label="Engagements" className="border-b border-slate-200 bg-white">
        <ul className="container-page flex flex-wrap justify-center gap-x-8 gap-y-3 py-5">
          {highlights.map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10 text-success">
                <Icon name={item.icon} className="h-4 w-4" />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Questions par thème */}
      <section className="section">
        <div className="container-page max-w-3xl">
          <div className="space-y-12 min-w-0">
            {numberedGroups.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-24 space-y-5">
                <Reveal className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white shadow-soft">
                    <Icon name={group.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                    {group.title}
                  </h2>
                  <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    {group.items.length} question{group.items.length > 1 ? "s" : ""}
                  </span>
                </Reveal>
                <div className="space-y-3">
                  {group.items.map((item, i) => (
                    <Reveal key={item.id} delay={i * 80}>
                      <FaqQuestion item={item} number={group.start + i + 1} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
