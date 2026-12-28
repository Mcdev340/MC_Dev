import type { Metadata } from "next";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import type { Lang, Translator } from "@/lib/i18n";
import { getVisibleProjects, slugToCategory, type ProjectData } from "@/data/projects";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { HeroFacts, PageHero, type HeroFact } from "@/components/ui/PageHero";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  // URL canonique sans « ?domaine= » : les vues filtrées comptent comme la même page
  return pageMetadata({
    lang,
    path: "/portfolio",
    title: t("Réalisations – Sites web et applications à Dakar", "Work – Websites and apps built in Dakar"),
    description: t(
      "Sites web, applications et automatisations réalisés par MC Dev à Dakar. Chaque projet indique s'il s'agit d'un projet client, pilote ou personnel.",
      "Websites, apps and automations built by MC Dev in Dakar. Each project states whether it's a client, pilot or personal project.",
    ),
  });
}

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
    <section aria-label={t("Comment lire les badges", "How to read the badges")} className="border-b border-slate-200 bg-surface/60 dark:bg-surface/40 dark:backdrop-blur-sm">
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

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("Réalisations", "Work"), path: "/portfolio" }]} />
      <PageHero
        icon="briefcase"
        eyebrow={t("Réalisations", "Work")}
        title={t(
          <>
            Des projets concrets, <span className="text-neon">que vous pouvez vérifier.</span>
          </>,
          <>
            Real projects, <span className="text-neon">that you can check.</span>
          </>,
        )}
        lead={t(
          "Chaque réalisation indique honnêtement s'il s'agit d'un projet client, d'un projet pilote ou d'un projet personnel. Les projets en ligne sont présentés en premier.",
          "Each project honestly states whether it's a client project, a pilot project or a personal project. Live projects are shown first.",
        )}
      >
        <HeroFacts items={buildFacts(projects, t)} />
      </PageHero>

      <BadgeLegend lang={lang} t={t} />

      <section className="section">
        <div className="container-page">
          <PortfolioGrid projects={projects} initialFilter={initialCategory ?? undefined} />
        </div>
      </section>

      <CtaBanner
        title={t("Vous avez un projet similaire ?", "Have a similar project?")}
        text={t(
          "Parlez-moi de votre activité : je vous propose une solution adaptée et un devis clair.",
          "Tell me about your business: I'll suggest a suitable solution and a clear quote.",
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
