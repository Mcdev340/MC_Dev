import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getProfile, type Figure } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import { Icon } from "@/components/ui/Icon";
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
      "Les compétences de Moussa Kathieuness Corréa : développement web full stack, applications mobiles, intelligence artificielle et automatisation.",
      "Moussa Kathieuness Corréa's skills: full stack web development, mobile apps, artificial intelligence and automation.",
    ),
    alternates: { canonical: "/competences" },
  };
}

function formatFigure(figure: Figure): string {
  return `${figure.prefix ?? ""}${figure.value}${figure.suffix ?? ""}`;
}

export default async function CompetencesPage() {
  const { lang, t } = await getT();
  const cta = getCta(lang);
  const profile = getProfile(lang);

  return (
    <>
      <PageHero
        icon="code"
        eyebrow={t("Compétences", "Skills")}
        title={t(
          <>Ce que je sais <span className="text-gradient">construire.</span></>,
          <>What I can <span className="text-gradient">build.</span></>,
        )}
        lead={t(
          "Trois domaines complémentaires pour couvrir un projet de bout en bout : le web, le mobile, l'intelligence artificielle et l'automatisation.",
          "Three complementary areas to cover a project end to end: web, mobile, artificial intelligence and automation.",
        )}
      >
        <HeroFacts items={profile.figures.map((figure) => ({ value: formatFigure(figure), label: figure.label }))} />
      </PageHero>

      {/* Domaines d'expertise */}
      <section className="section relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-cta/10 blur-3xl dark:bg-cta/20" aria-hidden />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon/10 blur-3xl" aria-hidden />

        <div className="container-page relative space-y-14">
          <Reveal className="mx-auto max-w-3xl space-y-5 text-center">
            <p className="eyebrow">{t("Mes domaines d'expertise", "My areas of expertise")}</p>
            <h2 className="section-title">
              {t("Des compétences complémentaires pour des solutions complètes.", "Complementary skills for complete solutions.")}
            </h2>
          </Reveal>
          <ExpertiseCards expertise={profile.expertise} />
        </div>
      </section>

      {/* Technologies */}
      <section className="section border-t border-slate-200 bg-surface/60 dark:border-white/5 dark:bg-transparent">
        <div className="container-page space-y-12">
          <Reveal className="mx-auto max-w-3xl space-y-5 text-center">
            <p className="eyebrow">{t("Technologies", "Technologies")}</p>
            <h2 className="section-title">{t("Les outils que j'utilise au quotidien.", "The tools I use every day.")}</h2>
          </Reveal>

          <Reveal>
            <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {profile.stack.map((tech) => (
                <li
                  key={tech}
                  className="glass neon-border flex items-center gap-3 px-4 py-4 font-semibold text-slate-900 transition hover:-translate-y-0.5"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cta to-neon" aria-hidden />
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="flex flex-col justify-center gap-3 sm:flex-row">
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
        title={t("Besoin de ces compétences pour votre projet ?", "Need these skills for your project?")}
        text={t(
          "Parlez-moi de votre besoin ou de votre offre : je vous réponds sous 24 h.",
          "Tell me about your need or your job offer: I'll reply within 24 hours.",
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
