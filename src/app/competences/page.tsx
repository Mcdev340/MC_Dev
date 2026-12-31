import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getProfile, type Figure, type Step } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import type { Translator } from "@/lib/i18n";
import { Icon } from "@/components/ui/Icon";
import { KineticText } from "@/components/ui/KineticText";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero, HeroFacts } from "@/components/ui/PageHero";
import { ExpertiseCards } from "@/components/profile/ExpertiseCards";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t(
      "Compétences – Développement web, mobile, IA et automatisation",
      "Skills – Web, mobile, AI and automation development",
    ),
    description: t(
      "Trois métiers, un seul développeur : web full stack, applications mobiles, intelligence artificielle et automatisation. Moussa Kathieuness Corréa, Dakar.",
      "Three crafts, one developer: full stack web, mobile apps, artificial intelligence and automation. Moussa Kathieuness Corréa, Dakar.",
    ),
    alternates: { canonical: "/competences" },
  };
}

function formatFigure(figure: Figure): string {
  return `${figure.prefix ?? ""}${figure.value}${figure.suffix ?? ""}`;
}

/** La méthode en quatre temps, reliés par un trait. */
function Method({ steps, t }: { steps: Step[]; t: Translator }) {
  return (
    <section className="section border-t border-slate-200">
      <div className="container-page space-y-14">
        <Reveal className="max-w-3xl space-y-4">
          <p className="eyebrow">{t("Méthode", "Method")}</p>
          <h2 className="section-title">
            <KineticText text={t("De la première question à la mise en ligne.", "From the first question to going live.")} />
          </h2>
        </Reveal>
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 120} className="border-t-2 border-accent pt-5">
                <p className="font-display text-sm font-semibold text-slate-500">{i + 1}</p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default async function CompetencesPage() {
  const { lang, t } = await getT();
  const cta = getCta(lang);
  const profile = getProfile(lang);

  return (
    <>
      <PageHero
        eyebrow={t("Compétences", "Skills")}
        title={t("Une idée, et tout ce qu'il faut", "One idea, and everything it takes")}
        accent={t("pour la mettre en ligne.", "to bring it live.")}
        lead={t(
          "L'interface, le serveur, l'application mobile et l'agent IA qui les relie : je construis l'ensemble, pour que chaque pièce s'emboîte.",
          "The interface, the server, the mobile app and the AI agent that connects them: I build the whole, so every piece fits.",
        )}
      >
        <HeroFacts items={profile.figures.map((figure) => ({ value: formatFigure(figure), label: figure.label }))} />
      </PageHero>

      {/* Domaines d'expertise */}
      <section className="section">
        <div className="container-page space-y-12">
          <Reveal className="max-w-3xl space-y-4">
            <p className="eyebrow">{t("Domaines d'expertise", "Areas of expertise")}</p>
            <h2 className="section-title">
              <KineticText text={t("Trois métiers, un\u00a0seul développeur.", "Three crafts, one\u00a0developer.")} />
            </h2>
          </Reveal>
          <ExpertiseCards expertise={profile.expertise} lang={lang} />
        </div>
      </section>

      <Method steps={profile.method} t={t} />

      {/* Technologies */}
      <section className="section border-t border-slate-200">
        <div className="container-page space-y-12">
          <Reveal className="max-w-3xl space-y-4">
            <p className="eyebrow">{t("Technologies", "Technologies")}</p>
            <h2 className="section-title">
              <KineticText text={t("Les outils que j'utilise au quotidien.", "The tools I use every day.")} />
            </h2>
          </Reveal>

          <Reveal>
            <ul className="flex flex-wrap gap-x-7 gap-y-2 sm:gap-x-10 sm:gap-y-3">
              {profile.stack.map((tech) => (
                <li
                  key={tech}
                  className="font-display text-2xl font-bold tracking-tight text-slate-500 transition-colors duration-300 hover:text-accent sm:text-4xl"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="flex flex-col gap-3 sm:flex-row">
            <Link href="/portfolio" className="btn-primary group">
              {t("Voir ces compétences en action", "See these skills in action")}
              <Icon name="arrow-right" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/parcours" className="btn-ghost group">
              <Icon name="briefcase" className="h-5 w-5" />
              {t("Mon parcours", "My journey")}
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title={t("Dites-moi ce que vous voulez construire.", "Tell me what you want to build.")}
        text={t(
          "Un besoin précis ou une simple intuition suffit pour commencer. Je vous réponds sous 24 h.",
          "A precise need or a simple hunch is enough to start. I'll reply within 24 hours.",
        )}
      >
        <Link href="/contact" className="btn-primary">{cta.discuss}</Link>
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
