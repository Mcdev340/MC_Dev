import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import type { Lang, Translator } from "@/lib/i18n";
import { getVisibleProjects, slugToCategory, type ProjectData } from "@/data/projects";
import { FeaturedProjectCard } from "@/components/portfolio/FeaturedProjectCard";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { HeroFacts, PageHero, type HeroFact } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  // URL canonique sans « ?domaine= » : les vues filtrées comptent comme la même page
  return pageMetadata({
    lang,
    path: "/portfolio",
    title: t("Projets – Études de cas de Moussa Kathieuness Corréa", "Projects – Case studies by Moussa Kathieuness Corréa"),
    description: t(
      "Le problème, la solution, le résultat : les projets de Moussa Kathieuness Corréa, développeur full stack, mobile et IA à Dakar, avec les avis de ses clients.",
      "The problem, the solution, the result: projects by Moussa Kathieuness Corréa, full stack, mobile and AI developer in Dakar, with client testimonials.",
    ),
  });
}

/**
 * À partir de ce nombre de projets, la page passe à la grille avec filtres,
 * compteurs et légende des badges. En dessous, chaque projet est montré en grand.
 */
const GRID_MIN_PROJECTS = 3;

/** Ce que veut dire chaque badge, affiché sous le haut de page. */
function getBadgeMeanings(t: Translator): { badge: ProjectData["badge"]; meaning: string }[] {
  return [
    { badge: "Projet client", meaning: t("réalisé pour une entreprise cliente", "built for a client company") },
    {
      badge: "Projet pilote",
      meaning: t("mené avec une entreprise, en phase de test", "run with a company, in a testing phase"),
    },
    {
      badge: "Projet personnel",
      meaning: t(
        "conçu de ma propre initiative, pour montrer un savoir-faire",
        "built on my own initiative, to show what I can do",
      ),
    },
  ];
}

const plural = (n: number, singular: string, pluralForm: string) =>
  n > 1 ? pluralForm : singular;

/** Chiffres clés calculés à partir des projets affichés. */
function buildFacts(projects: ProjectData[], t: Translator): HeroFact[] {
  const online = projects.filter((p) => p.liveUrl).length;
  const clients = projects.filter((p) => p.badge === "Projet client").length;
  return [
    {
      value: String(projects.length),
      label: t(
        plural(projects.length, "réalisation présentée", "réalisations présentées"),
        plural(projects.length, "project shown", "projects shown"),
      ),
    },
    {
      value: String(online),
      label: t(
        plural(online, "site en ligne, à visiter", "sites en ligne, à visiter"),
        plural(online, "live website to visit", "live websites to visit"),
      ),
    },
    {
      value: String(clients),
      label: t(plural(clients, "projet client", "projets clients"), plural(clients, "client project", "client projects")),
    },
  ];
}

function BadgeLegend({ lang, t }: { lang: Lang; t: Translator }) {
  return (
    <section aria-label={t("Comment lire les badges", "How to read the badges")} className="border-b border-slate-200 bg-surface/60 dark:bg-surface/40">
      <div className="container-page flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 text-sm font-semibold text-slate-900">
          {t("Comment lire les badges :", "How to read the badges:")}
        </p>
        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {getBadgeMeanings(t).map((item) => (
            <li key={item.badge} className="flex items-center gap-2 text-sm text-slate-600">
              <ProjectBadge badge={item.badge} lang={lang} />
              {item.meaning}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Props = { searchParams: Promise<{ domaine?: string }> };

export default async function PortfolioPage({ searchParams }: Props) {
  const { domaine } = await searchParams;
  const initialCategory = domaine ? slugToCategory(domaine) : null;
  const { lang, t } = await getT();
  const CTA = getCta(lang);
  const projects = getVisibleProjects(lang);
  const showGrid = projects.length >= GRID_MIN_PROJECTS || initialCategory !== null;

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("Projets", "Projects"), path: "/portfolio" }]} />
      <PageHero
        eyebrow={t("Projets", "Projects")}
        title={t("Du concret,", "Real work,")}
        accent={t("que vous pouvez vérifier.", "that you can check.")}
        lead={t(
          "Chaque fiche raconte le problème, la solution et le résultat. Et dit franchement s'il s'agit d'un projet client, pilote ou personnel.",
          "Each page covers the problem, the solution and the result. And says plainly whether it's a client, pilot or personal project.",
        )}
      >
        {showGrid && <HeroFacts items={buildFacts(projects, t)} />}
      </PageHero>

      {showGrid && <BadgeLegend lang={lang} t={t} />}

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">{t("Les projets", "The projects")}</h2>
          {showGrid ? (
            <PortfolioGrid projects={projects} initialFilter={initialCategory ?? undefined} />
          ) : (
            <div className="space-y-8">
              {projects.map((project) => (
                <Reveal key={project.id}>
                  <FeaturedProjectCard project={project} lang={lang} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Testimonials lang={lang} />

      <CtaBanner
        title={t("Le prochain projet de cette page peut être le vôtre.", "The next project on this page could be yours.")}
        text={t(
          "Parlez-moi de votre activité et de ce qui vous freine : je vous propose une solution adaptée.",
          "Tell me about your business and what slows it down: I'll suggest a solution that fits.",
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
