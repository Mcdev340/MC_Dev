import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { processCommitments, processSteps } from "@/data/process";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Processus – Comment nous allons travailler ensemble",
  description:
    "7 étapes claires, de l'échange découverte au suivi : vous validez chaque étape, un point chaque semaine sur WhatsApp, 30 jours de corrections offertes.",
};

export default function ProcessusPage() {
  return (
    <>
      <PageHeader
        eyebrow="Processus"
        title="Vous savez toujours où on en est."
        lead="Un projet bien mené, c'est un projet où vous savez toujours où on en est. Voici exactement comment nous allons travailler ensemble."
      />

      <section className="section" aria-labelledby="etapes-title">
        <h2 id="etapes-title" className="sr-only">
          Les 7 étapes
        </h2>
        <div className="container-page max-w-5xl">
          <ol className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 sm:before:left-6">
            {processSteps.map((step) => (
              <li key={step.id} className="relative pl-14 sm:pl-20">
                <span className="absolute left-0 top-5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-cta font-display text-lg font-bold text-white ring-4 ring-background">
                  {step.id}
                </span>
                <Reveal>
                  <article className="card p-6 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/5 px-3 py-1 text-sm font-medium text-accent">
                        <Icon name="clock" className="h-4 w-4" />
                        {step.duration}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{step.what}</p>
                    <dl className="grid gap-4 sm:grid-cols-2 border-t border-slate-100 pt-4">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Ce que vous fournissez
                        </dt>
                        <dd className="mt-1 text-slate-700">{step.clientProvides}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                          Ce que je livre
                        </dt>
                        <dd className="mt-1 font-medium text-slate-900">{step.iDeliver}</dd>
                      </div>
                    </dl>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white border-y border-slate-200" aria-labelledby="engagements-title">
        <div className="container-page max-w-5xl space-y-8">
          <Reveal>
            <h2 id="engagements-title" className="section-title">
              Mes engagements
            </h2>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {processCommitments.map((item, i) => (
              <li key={item}>
                <Reveal delay={i * 80} className="h-full">
                  <div className="h-full flex gap-3 rounded-2xl border border-slate-200 bg-background p-5 text-slate-800 font-medium leading-relaxed">
                    <Icon name="shield" className="h-6 w-6 shrink-0 text-success" />
                    {item}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
