import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import {
  processCommitments,
  processPhases,
  processSteps,
  type ProcessPhase,
  type ProcessStep,
} from "@/data/process";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { HeroFacts, PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Processus – Comment nous allons travailler ensemble",
  description:
    "7 étapes claires, de l'échange découverte au suivi : vous validez chaque étape, un point chaque semaine sur WhatsApp, 30 jours de corrections offertes.",
};

const STEP_COUNT = processSteps.length;

const heroFacts = [
  { value: `${STEP_COUNT} étapes`, label: "de l'échange au suivi" },
  { value: "1 point", label: "d'avancement chaque semaine" },
  { value: "30 jours", label: "de corrections offertes" },
];

/** Les phases avec leurs étapes, dans l'ordre. */
const phases = processPhases.map((phase) => ({
  ...phase,
  steps: phase.stepIds
    .map((id) => processSteps.find((step) => step.id === id))
    .filter((step): step is ProcessStep => Boolean(step)),
}));

const formatStepRange = (ids: number[]) =>
  ids.length > 1 ? `Étapes ${ids[0]} à ${ids[ids.length - 1]}` : `Étape ${ids[0]}`;

/** Bandeau sous le haut de page : les 3 temps du projet, cliquables. */
function PhaseOverview() {
  return (
    <section aria-label="Les 3 temps du projet" className="border-b border-slate-200 bg-white">
      <ol className="container-page grid gap-3 py-6 sm:grid-cols-3 sm:gap-4">
        {phases.map((phase, i) => (
          <li key={phase.id}>
            <a
              href={`#phase-${phase.id}`}
              className="group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-background px-4 py-3.5 transition hover:border-accent/30 hover:bg-white hover:shadow-soft"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cta/10 font-display text-lg font-extrabold text-cta transition group-hover:bg-cta group-hover:text-white">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-display font-bold text-slate-900">{phase.title}</span>
                <span className="block text-sm text-slate-500">{formatStepRange(phase.stepIds)}</span>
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
function StepCard({ step }: { step: ProcessStep }) {
  return (
    <li id={`etape-${step.id}`} className="relative scroll-mt-28 pl-16 sm:pl-24">
      <span className="absolute left-0 top-6 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-soft ring-4 ring-background">
        <Icon name={step.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
      </span>
      <Reveal>
        <article className="card card-hover p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cta">
                Étape {step.id} sur {STEP_COUNT}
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
                Ce que vous fournissez
              </dt>
              <dd className="mt-1.5 text-slate-700">{step.clientProvides}</dd>
            </div>
            <div className="rounded-xl bg-success/5 p-4 ring-1 ring-success/20">
              <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                <Icon name="check-circle" className="h-4 w-4" />
                Ce que je livre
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
function PhaseSection({ phase, index }: { phase: ProcessPhase & { steps: ProcessStep[] }; index: number }) {
  return (
    <div id={`phase-${phase.id}`} className="scroll-mt-28 space-y-6">
      <Reveal className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="rounded-full bg-cta/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cta">
          Temps {index + 1}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">{phase.title}</h2>
        <p className="w-full text-slate-500 sm:w-auto">{phase.intro}</p>
      </Reveal>
      <ol className="relative space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-accent/40 before:to-cta/40 sm:before:left-7">
        {phase.steps.map((step) => (
          <StepCard key={step.id} step={step} />
        ))}
      </ol>
    </div>
  );
}

function Commitments() {
  return (
    <section className="section bg-white border-y border-slate-200" aria-labelledby="engagements-title">
      <div className="container-page">
        <div className="mx-auto max-w-5xl space-y-8">
          <Reveal className="text-center">
            <h2 id="engagements-title" className="section-title">
              Mes engagements
            </h2>
            <p className="section-lead mx-auto mt-3">
              Quel que soit le projet, voici ce sur quoi vous pouvez compter.
            </p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processCommitments.map((item, i) => (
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

export default function ProcessusPage() {
  return (
    <>
      <PageHero
        icon="trending-up"
        eyebrow="Processus"
        title={
          <>
            Vous savez toujours <span className="text-gold">où on en est.</span>
          </>
        }
        lead={`Voici exactement comment nous allons travailler ensemble : ${STEP_COUNT} étapes, et vous validez chacune avant de passer à la suivante.`}
      >
        <HeroFacts items={heroFacts} />
      </PageHero>

      <PhaseOverview />

      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-4xl space-y-16">
            {phases.map((phase, index) => (
              <PhaseSection key={phase.id} phase={phase} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Commitments />

      <CtaBanner
        title="On commence par l'échange découverte ?"
        text="30 minutes pour comprendre votre activité et vos objectifs. C'est gratuit et sans engagement."
      >
        <Link href="/contact" className="btn-primary">
          {CTA.discuss}
        </Link>
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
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
