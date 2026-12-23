import type { Metadata } from "next";
import Link from "next/link";
import { faqAnswerText, getFaqItems, type FaqItem } from "@/data/faq";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { getT } from "@/lib/i18n-server";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import type { Lang, Translator } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/faq",
    title: t("FAQ – Vos questions avant de travailler ensemble", "FAQ – Your questions before working together"),
    description: t(
      "Propriété du site, délais, paiement par Wave ou Orange Money, frais après la livraison, assistant en wolof : les réponses avant de lancer votre projet.",
      "Website ownership, timelines, payment by Wave or Orange Money, costs after delivery, a Wolof-speaking assistant: answers before you start your project.",
    ),
  });
}

type FaqGroupConfig = {
  id: string;
  title: string;
  /** Une ligne qui résume ce que couvre le thème. */
  intro: string;
  icon: IconName;
  ids: string[];
};

/** Les questions rangées par thème (les textes restent dans data/faq.ts). */
function getFaqGroups(t: Translator): FaqGroupConfig[] {
  return [
    {
      id: "votre-site",
      title: t("Votre site", "Your website"),
      intro: t(
        "À qui il appartient, qui le modifie, et ce qu'il faut pour démarrer.",
        "Who owns it, who edits it, and what you need to get started.",
      ),
      icon: "shield",
      ids: ["propriete", "modifier", "contenu"],
    },
    {
      id: "delais-budget",
      title: t("Délais et budget", "Timeline and budget"),
      intro: t(
        "Combien de temps, comment payer, et ce qui reste à prévoir ensuite.",
        "How long it takes, how to pay, and what to plan for afterwards.",
      ),
      icon: "wallet",
      ids: ["delais", "paiement", "frais"],
    },
    {
      id: "suivi-ia",
      title: t("Suivi et assistant IA", "Support and AI assistant"),
      intro: t(
        "Ce qui se passe après la mise en ligne, et ce que sait faire l'assistant.",
        "What happens after launch, and what the assistant can do.",
      ),
      icon: "bot",
      ids: ["probleme", "wolof"],
    },
  ];
}

type FaqGroupData = FaqGroupConfig & {
  items: FaqItem[];
  /** Nombre de questions des thèmes précédents, pour numéroter 01 à 08 à la suite. */
  start: number;
};

function buildGroups(lang: Lang, t: Translator): FaqGroupData[] {
  const faqItems = getFaqItems(lang);
  let previousCount = 0;
  return getFaqGroups(t).map((group) => {
    const items = group.ids
      .map((id) => faqItems.find((item) => item.id === id))
      .filter((item): item is FaqItem => Boolean(item));
    const start = previousCount;
    previousCount += items.length;
    return { ...group, items, start };
  });
}

const formatNumber = (n: number) => String(n).padStart(2, "0");

/** Une question : carte qui s'ouvre (details/summary, fonctionne sans JavaScript). */
function FaqQuestion({ item, number }: { item: FaqItem; number: number }) {
  return (
    <details
      id={item.id}
      open={number === 1}
      className="group scroll-mt-28 rounded-2xl border border-slate-200 bg-surface shadow-sm transition-all duration-300 hover:border-accent/30 hover:shadow-md open:border-accent/30 open:shadow-lift"
    >
      <summary className="flex cursor-pointer list-none items-start gap-4 rounded-2xl p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-display text-sm font-bold text-slate-500 transition-colors group-open:bg-accent group-open:text-white dark:group-open:bg-blue-600"
          aria-hidden
        >
          {formatNumber(number)}
        </span>
        <span className="flex-1 pt-0.5 font-display text-base sm:text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-accent">
          {item.question}
        </span>
        <span
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-all duration-300 group-open:rotate-45 group-open:bg-cta group-open:text-cta-ink"
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </summary>
      <div className="px-5 pb-6 sm:px-6 sm:pl-[4.5rem] motion-safe:group-open:animate-fade-up">
        <p className="border-l-2 border-gold pl-4 font-display text-base sm:text-lg font-semibold text-slate-900 leading-snug">
          {item.answer}
        </p>
        {item.details && (
          <ul className="mt-4 space-y-2.5 rounded-xl bg-slate-50 p-4 sm:p-5 ring-1 ring-slate-100">
            {item.details.map((detail) => (
              <li key={detail} className="flex gap-3 text-slate-600 leading-relaxed">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

/** Un thème : en-tête (icône, titre, résumé) puis ses questions. */
function FaqGroup({
  group,
  index,
  groupCount,
  t,
}: {
  group: FaqGroupData;
  index: number;
  groupCount: number;
  t: Translator;
}) {
  return (
    <div id={group.id} className="scroll-mt-28 space-y-5">
      <Reveal className="flex items-start gap-4 border-b border-slate-200 pb-5">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-soft dark:bg-blue-600">
          <Icon name={group.icon} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            {t(`Thème ${index + 1} sur ${groupCount}`, `Topic ${index + 1} of ${groupCount}`)}
          </p>
          <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
            {group.title}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-slate-500">{group.intro}</p>
        </div>
        <span className="hidden sm:inline-flex shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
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
  );
}

function FaqHero({ groups, questionCount, t }: { groups: FaqGroupData[]; questionCount: number; t: Translator }) {
  return (
    <PageHero
      icon="help-circle"
      eyebrow={t(`FAQ · ${questionCount} questions fréquentes`, `FAQ · ${questionCount} frequently asked questions`)}
      title={t(
        <>
          Vos questions, mes <span className="text-gold">réponses claires.</span>
        </>,
        <>
          Your questions, my <span className="text-gold">clear answers.</span>
        </>,
      )}
      lead={t(
        "Avant de vous lancer, vous voulez être rassuré : à qui appartient le site, combien ça coûte vraiment, et si je serai encore là après. Voici les réponses.",
        "Before you start, you want to be reassured: who owns the website, what it really costs, and whether I'll still be around afterwards. Here are the answers.",
      )}
    >
      {/* Accès direct aux thèmes */}
      <nav aria-label={t("Thèmes de la FAQ", "FAQ topics")} className="flex flex-wrap justify-center gap-2">
        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-accent shadow-soft transition hover:-translate-y-0.5 hover:bg-gold hover:text-[#0f172a]"
          >
            <Icon name={group.icon} className="h-4 w-4" />
            {group.title}
          </a>
        ))}
      </nav>
    </PageHero>
  );
}

export default async function FaqPage() {
  const { lang, t } = await getT();
  const CTA = getCta(lang);
  const faqItems = getFaqItems(lang);
  const groups = buildGroups(lang, t);

  const highlights: { icon: IconName; label: string }[] = [
    { icon: "clock", label: t("Réponse sous 24 h", "Reply within 24 h") },
    { icon: "file-text", label: t("Devis gratuit", "Free quote") },
    { icon: "shield", label: t("Le site est à vous", "The website is yours") },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item) },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: "FAQ", path: "/faq" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Haut de page bleu nuit, comme l'accueil */}
      <FaqHero groups={groups} questionCount={faqItems.length} t={t} />

      {/* 2. Engagements */}
      <section aria-label={t("Engagements", "Commitments")} className="border-b border-slate-200 bg-surface">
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

      {/* 3. Questions par thème, sur une colonne de lecture confortable */}
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl min-w-0 space-y-14">
            {groups.map((group, index) => (
              <FaqGroup key={group.id} group={group} index={index} groupCount={groups.length} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Une question sans réponse ici : contact direct */}
      <CtaBanner
        title={t("Une autre question ? Écrivez-moi.", "Another question? Write to me.")}
        text={t(
          "Je vous réponds sous 24 h. Et si tout est clair pour vous, je vous envoie un devis gratuit sous 48 h, sans engagement.",
          "I'll reply within 24 h. And if everything is clear to you, I'll send you a free quote within 48 h, with no commitment.",
        )}
      >
        <a
          href={whatsappLink(getWhatsappMessages(lang).home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-4 w-4" />
          {CTA.whatsapp}
        </a>
        <Link href="/contact#formulaire" className="btn-ghost-light">
          {CTA.quote}
        </Link>
      </CtaBanner>
    </>
  );
}
