import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import {
  getProcessCommitments,
  getProcessPhases,
  getProcessSteps,
  type ProcessCommitment,
  type ProcessPhase,
  type ProcessStep,
} from "@/data/process";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { HeroFacts, PageHero } from "@/components/ui/PageHero";
import { getT } from "@/lib/i18n-server";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import type { Lang, Translator } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/processus",
    title: t("Processus – Comment nous allons travailler ensemble", "Process – How we will work together"),
    description: t(
      "7 étapes claires, de l'échange découverte au suivi : vous validez chaque étape, un point chaque semaine sur WhatsApp, 30 jours de corrections offertes.",
      "7 clear steps, from the discovery call to ongoing support: you approve every step, a weekly update on WhatsApp, 30 days of free fixes.",
    ),
  });
}

/** Les phases avec leurs étapes, dans l'ordre. */
function getPhases(lang: Lang) {
  const steps = getProcessSteps(lang);
  return getProcessPhases(lang).map((phase) => ({
    ...phase,
    steps: phase.stepIds
      .map((id) => steps.find((step) => step.id === id))
      .filter((step): step is ProcessStep => Boolean(step)),
  }));
}

type Phase = ProcessPhase & { steps: ProcessStep[] };

const formatStepRange = (ids: number[], t: Translator) =>
  ids.length > 1
    ? t(`Étapes ${ids[0]} à ${ids[ids.length - 1]}`, `Steps ${ids[0]} to ${ids[ids.length - 1]}`)
    : t(`Étape ${ids[0]}`, `Step ${ids[0]}`);

/** Bandeau sous le haut de page : les 3 temps du projet, cliquables. */
function PhaseOverview({ phases, t }: { phases: Phase[]; t: Translator }) {
  return (
    <section aria-label={t("Les 3 temps du projet", "The 3 stages of the project")} className="border-b border-slate-200 bg-surface">
      <ol className="container-page grid gap-3 py-6 sm:grid-cols-3 sm:gap-4">
        {phases.map((phase, i) => (
          <li key={phase.id}>
            <a
              href={`#phase-${phase.id}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-background px-4 py-3.5 transition hover:border-accent/30 hover:bg-surface hover:shadow-soft"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cta/10 font-display text-lg font-extrabold text-cta-strong transition group-hover:bg-cta group-hover:text-cta-ink">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-display font-bold text-slate-900">{phase.title}</span>
                <span className="block text-sm text-slate-500">{formatStepRange(phase.stepIds, t)}</span>
              </span>
              <Icon name="arrow-right" className="ml-auto h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Une étape : pastille avec icône sur la ligne, puis la carte détaillée. */
function StepCard({ step, stepCount, t }: { step: ProcessStep; stepCount: number; t: Translator }) {
  return (
    <li id={`etape-${step.id}`} className="relative scroll-mt-28 pl-16 sm:pl-24">
      <span className="absolute left-0 top-6 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-soft ring-4 ring-background dark:bg-blue-600">
        <Icon name={step.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
      <Reveal>
        <article className="card card-hover p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cta-strong">
                {t(`Étape ${step.id} sur ${stepCount}`, `Step ${step.id} of ${stepCount}`)}
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                {step.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/5 px-3 py-1 text-sm font-medium text-accent ring-1 ring-accent/10">
              <Icon name="clock" className="h-4 w-4" />
              {step.duration}
            </span>
          </div>
          <p className="mt-3 text-slate-700 leading-relaxed">{step.what}</p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Icon name="user" className="h-4 w-4" />
                {t("Ce que vous fournissez", "What you provide")}
              </dt>
              <dd className="mt-1.5 text-slate-700">{step.clientProvides}</dd>
            </div>
            <div className="rounded-xl bg-success/5 p-4 ring-1 ring-success/20">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                <Icon name="check-circle" className="h-4 w-4" />
                {t("Ce que je livre", "What I deliver")}
              </dt>
              <dd className="mt-1.5 font-medium text-slate-900">{step.iDeliver}</dd>
            </div>
          </dl>
        </article>
      </Reveal>
    </li>
  );
}

/** Une phase : son titre, puis ses étapes reliées par une ligne verticale. */
function PhaseSection({
  phase,
  index,
  stepCount,
  t,
}: {
  phase: Phase;
  index: number;
  stepCount: number;
  t: Translator;
}) {
  return (
    <div id={`phase-${phase.id}`} className="scroll-mt-28 space-y-6">
      <Reveal className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="rounded-full bg-cta/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cta-strong">
          {t(`Temps ${index + 1}`, `Stage ${index + 1}`)}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">{phase.title}</h2>
        <p className="w-full text-slate-500 sm:w-auto">{phase.intro}</p>
      </Reveal>
      <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-accent/40 before:to-cta/40 sm:before:left-7">
        {phase.steps.map((step) => (
          <StepCard key={step.id} step={step} stepCount={stepCount} t={t} />
        ))}
      </ol>
    </div>
  );
}

function Commitments({ commitments, t }: { commitments: ProcessCommitment[]; t: Translator }) {
  return (
    <section className="section bg-surface border-y border-slate-200" aria-labelledby="engagements-title">
      <div className="container-page">
        <div className="mx-auto max-w-5xl space-y-8">
          <Reveal className="text-center">
            <h2 id="engagements-title" className="section-title">
              {t("Mes engagements", "My commitments")}
            </h2>
            <p className="section-lead mx-auto mt-3">
              {t(
                "Quel que soit le projet, voici ce sur quoi vous pouvez compter.",
                "Whatever the project, here's what you can count on.",
              )}
            </p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item, i) => (
              <li key={item.text}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="card-hover h-full rounded-2xl border border-slate-200 bg-background p-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <p className="mt-4 font-medium leading-relaxed text-slate-800">{item.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default async function ProcessusPage() {
  const { lang, t } = await getT();
  const CTA = getCta(lang);
  const phases = getPhases(lang);
  const stepCount = getProcessSteps(lang).length;

  const heroFacts = [
    { value: t(`${stepCount} étapes`, `${stepCount} steps`), label: t("de l'échange au suivi", "from first talk to support") },
    { value: t("1 point", "1 update"), label: t("d'avancement chaque semaine", "on progress every week") },
    { value: t("30 jours", "30 days"), label: t("de corrections offertes", "of free fixes") },
  ];

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("Processus", "Process"), path: "/processus" }]} />
      <PageHero
        icon="trending-up"
        eyebrow={t("Processus", "Process")}
        title={t(
          <>
            Vous savez toujours <span className="text-gold">où on en est.</span>
          </>,
          <>
            You always know <span className="text-gold">where things stand.</span>
          </>,
        )}
        lead={t(
          `Voici exactement comment nous allons travailler ensemble : ${stepCount} étapes, et vous validez chacune avant de passer à la suivante.`,
          `Here's exactly how we will work together: ${stepCount} steps, and you approve each one before moving on to the next.`,
        )}
      >
        <HeroFacts items={heroFacts} />
      </PageHero>

      <PhaseOverview phases={phases} t={t} />

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-4xl space-y-16">
            {phases.map((phase, index) => (
              <PhaseSection key={phase.id} phase={phase} index={index} stepCount={stepCount} t={t} />
            ))}
          </div>
        </div>
      </section>

      <Commitments commitments={getProcessCommitments(lang)} t={t} />

      <CtaBanner
        title={t("On commence par l'échange découverte ?", "Shall we start with the discovery call?")}
        text={t(
          "30 minutes pour comprendre votre activité et vos objectifs. C'est gratuit et sans engagement.",
          "30 minutes to understand your business and your goals. It's free and with no commitment.",
        )}
      >
        <Link href="/contact" className="btn-primary">
          {CTA.discuss}
        </Link>
        <a
          href={whatsappLink(getWhatsappMessages(lang).home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light"
        >
          {CTA.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
