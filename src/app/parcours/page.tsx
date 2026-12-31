import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getProfile, type Formation, type TimelineItem } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import type { Translator } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { KineticText } from "@/components/ui/KineticText";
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

/** Expériences en ligne de temps verticale. */
function Experiences({ timeline, t }: { timeline: TimelineItem[]; t: Translator }) {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{t("Expériences", "Experience")}</p>
          <h2 className="section-title mt-4">
            <KineticText text={t("Formé sur le terrain, par de vrais projets.", "Trained in the field, on real projects.")} />
          </h2>
          <p className="section-lead mt-5">
            {t(
              "Une plateforme éducative, un logiciel comptable, un outil d'audit : chaque mission m'a appris à partir du besoin réel.",
              "An educational platform, accounting software, an audit tool: each assignment taught me to start from the real need.",
            )}
          </p>
        </Reveal>

        <ol className="relative space-y-14 border-l border-accent/50 pl-8 sm:pl-12">
          {timeline.map((item, index) => (
            <li key={`${item.company}-${item.role}`} className="relative">
              <span className="absolute -left-[2.53rem] top-2 flex h-4 w-4 sm:-left-[3.53rem]" aria-hidden>
                {item.current && <span className="absolute h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />}
                <span
                  className={`relative h-4 w-4 rounded-full border-2 border-accent ring-4 ring-background ${
                    item.current ? "bg-accent" : "bg-background"
                  }`}
                />
              </span>
              <Reveal delay={index * 80}>
                <article>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{item.company}</h3>
                  <p className="mt-1.5 text-lg font-semibold text-accent">{item.role}</p>
                  {item.period && <p className="mt-1 font-medium text-slate-500">{item.period}</p>}
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">{item.text}</p>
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
    <section className="section border-t border-slate-200">
      <div className="container-page space-y-12">
        <Reveal className="max-w-3xl space-y-4">
          <p className="eyebrow">{t("Formations", "Education")}</p>
          <h2 className="section-title">
            <KineticText text={t("Un cap\u00a0: la\u00a0donnée et l'IA.", "One direction: data and\u00a0AI.")} />
          </h2>
        </Reveal>

        <ul className="grid gap-10 md:grid-cols-2 lg:gap-16">
          {formations.map((formation, index) => (
            <li key={formation.title} className="h-full">
              <Reveal delay={index * 100} className="h-full">
                <article className="border-t-2 border-accent pt-5">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">{formation.title}</h3>
                  <p className="mt-2 text-lg text-slate-600">{formation.school}</p>
                  {formation.period && <p className="mt-1 font-medium text-slate-500">{formation.period}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="flex flex-col gap-3 sm:flex-row">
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
        eyebrow={t("Parcours", "Journey")}
        title={t("Quatre entreprises,", "Four companies,")}
        accent={t("une même exigence.", "one standard.")}
        lead={t(
          "Des premiers stages à mon poste actuel de développeur full stack et mobile chez Tounka Express : construire des outils dont les équipes se servent.",
          "From my first internships to my current role as a full stack and mobile developer at Tounka Express: building tools that teams use.",
        )}
      />

      <Experiences timeline={profile.timeline} t={t} />
      <Formations formations={profile.formations} t={t} />

      <CtaBanner
        title={t("La prochaine étape s'écrit peut-être avec vous.", "The next step could be with you.")}
        text={t(
          "Un poste, une mission ou un projet : écrivez-moi, je vous réponds sous 24 h.",
          "A position, an assignment or a project: write to me, I'll reply within 24 hours.",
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
