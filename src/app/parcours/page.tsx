import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getProfile, type Formation, type TimelineItem } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import type { Translator } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t(
      "Parcours – Expériences et formations de Moussa Kathieuness Corréa",
      "Journey – Moussa Kathieuness Corréa's experience and education",
    ),
    description: t(
      "Expériences professionnelles et formations de Moussa Kathieuness Corréa, développeur full stack, mobile et IA à Dakar.",
      "Professional experience and education of Moussa Kathieuness Corréa, full stack, mobile and AI developer in Dakar.",
    ),
    alternates: { canonical: "/parcours" },
  };
}

/** Expériences en ligne de temps verticale, avec un trait lumineux. */
function Experiences({ timeline, t }: { timeline: TimelineItem[]; t: Translator }) {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t("Expériences", "Experience")}</p>
          <h2 className="section-title mt-4">
            {t("Des expériences qui construisent mon expertise.", "Experiences that build my expertise.")}
          </h2>
          <p className="section-lead mt-5">
            {t(
              "De la plateforme éducative au logiciel comptable, chaque mission m'a appris à partir du besoin réel.",
              "From an educational platform to accounting software, each assignment taught me to start from the real need.",
            )}
          </p>
          <div className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cta to-neon" />
        </Reveal>

        <ol className="relative space-y-6 border-l border-slate-200 pl-8 dark:border-white/10 sm:pl-10">
          {/* Trait lumineux par-dessus la ligne grise */}
          <span className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-cta via-neon to-transparent" aria-hidden />
          {timeline.map((item, index) => (
            <li key={`${item.company}-${item.role}`} className="relative">
              <span
                className={`absolute -left-[2.55rem] top-7 h-4 w-4 rounded-full ring-4 ring-background sm:-left-[3.05rem] ${
                  item.current ? "bg-neon shadow-neon" : "bg-cta"
                }`}
                aria-hidden
              />
              <Reveal delay={index * 80}>
                <article className={`glass neon-border p-6 ${item.current ? "!border-neon/40" : ""}`}>
                  {(item.period || item.current) && (
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      {item.period && (
                        <p className="text-xs font-bold uppercase tracking-wider text-cta-strong">{item.period}</p>
                      )}
                      {item.current && (
                        <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                          {t("En cours", "Current")}
                        </span>
                      )}
                    </div>
                  )}
                  <h3 className="font-display text-lg font-bold text-slate-900">{item.role}</h3>
                  <p className="font-semibold text-accent">{item.company}</p>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Formations({ formations, t }: { formations: Formation[]; t: Translator }) {
  return (
    <section className="section border-t border-slate-200 bg-surface/60 dark:border-white/5 dark:bg-transparent">
      <div className="container-page space-y-12">
        <Reveal className="mx-auto max-w-3xl space-y-5 text-center">
          <p className="eyebrow">{t("Formations", "Education")}</p>
          <h2 className="section-title">{t("Apprendre en continu.", "Always learning.")}</h2>
        </Reveal>

        <ul className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {formations.map((formation, index) => (
            <li key={formation.title} className="h-full">
              <Reveal delay={index * 100} className="h-full">
                <article className="glass neon-border flex h-full gap-5 p-6 sm:p-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cta to-blue-600 text-white shadow-lift">
                    <Icon name="graduation" className="h-7 w-7" />
                  </span>
                  <div>
                    {formation.period && (
                      <p className="text-xs font-bold uppercase tracking-wider text-cta-strong">{formation.period}</p>
                    )}
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900">{formation.title}</h3>
                    <p className="mt-1 text-slate-600">{formation.school}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/competences" className="btn-ghost group">
            <Icon name="code" className="h-5 w-5" />
            {t("Mes compétences", "My skills")}
          </Link>
          <Link href="/portfolio" className="btn-primary group">
            {t("Voir mes projets", "See my projects")}
            <Icon name="arrow-right" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default async function ParcoursPage() {
  const { lang, t } = await getT();
  const cta = getCta(lang);
  const profile = getProfile(lang);

  return (
    <>
      <PageHero
        icon="briefcase"
        eyebrow={t("Parcours", "Journey")}
        title={t(
          <>Mon parcours, <span className="text-gradient">étape par étape.</span></>,
          <>My journey, <span className="text-gradient">step by step.</span></>,
        )}
        lead={t(
          "Mes expériences en entreprise et mes formations, du stage à mon poste actuel de développeur full stack et mobile.",
          "My work experience and education, from internships to my current role as a full stack and mobile developer.",
        )}
      />

      <Experiences timeline={profile.timeline} t={t} />
      <Formations formations={profile.formations} t={t} />

      <CtaBanner
        title={t("Mon profil vous intéresse ?", "Interested in my profile?")}
        text={t(
          "Pour un projet ou une opportunité, écrivez-moi : je vous réponds sous 24 h.",
          "For a project or a job opportunity, write to me: I'll reply within 24 hours.",
        )}
      >
        <Link href="/contact?sujet=recrutement" className="btn-primary">
          <Icon name="briefcase" className="h-5 w-5" />
          {t("Proposer une opportunité", "Offer an opportunity")}
        </Link>
        <a
          href={whatsappLink(getWhatsappMessages(lang).home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {cta.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
