import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { getVisibleProjects, slugToCategory, type ProjectData } from "@/data/projects";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { HeroFacts, PageHero, type HeroFact } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Réalisations – Sites, applications et automatisations",
  description:
    "Sites web, applications et automatisations réalisés par MC Dev à Dakar. Chaque projet indique s'il s'agit d'un projet client, pilote ou personnel.",
};

/** Ce que veut dire chaque badge, affiché sous le haut de page. */
const BADGE_MEANINGS: { badge: ProjectData["badge"]; meaning: string }[] = [
  { badge: "Projet client", meaning: "réalisé pour une entreprise cliente" },
  { badge: "Projet pilote", meaning: "mené avec une entreprise, en phase de test" },
  { badge: "Projet personnel", meaning: "conçu de ma propre initiative, pour montrer un savoir-faire" },
];

const plural = (n: number, singular: string, pluralForm: string) =>
  n > 1 ? pluralForm : singular;

/** Chiffres clés calculés à partir des projets affichés. */
function buildFacts(projects: ProjectData[]): HeroFact[] {
  const online = projects.filter((p) => p.liveUrl).length;
  const clients = projects.filter((p) => p.badge === "Projet client").length;
  return [
    { value: String(projects.length), label: plural(projects.length, "réalisation présentée", "réalisations présentées") },
    { value: String(online), label: plural(online, "site en ligne, à visiter", "sites en ligne, à visiter") },
    { value: String(clients), label: plural(clients, "projet client", "projets clients") },
  ];
}

function BadgeLegend() {
  return (
    <section aria-label="Comment lire les badges" className="border-b border-slate-200 bg-white">
      <div className="container-page flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 text-sm font-semibold text-slate-900">Comment lire les badges :</p>
        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
          {BADGE_MEANINGS.map((item) => (
            <li key={item.badge} className="flex items-center gap-2 text-sm text-slate-600">
              <ProjectBadge badge={item.badge} />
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
  const projects = getVisibleProjects();

  return (
    <>
      <PageHero
        icon="briefcase"
        eyebrow="Réalisations"
        title={
          <>
            Des projets concrets, <span className="text-gold">que vous pouvez vérifier.</span>
          </>
        }
        lead="Chaque réalisation indique honnêtement s'il s'agit d'un projet client, d'un projet pilote ou d'un projet personnel. Les projets en ligne sont présentés en premier."
      >
        <HeroFacts items={buildFacts(projects)} />
      </PageHero>

      <BadgeLegend />

      <section className="section">
        <div className="container-page">
          <PortfolioGrid projects={projects} initialFilter={initialCategory ?? undefined} />
        </div>
      </section>

      <CtaBanner
        title="Vous avez un projet similaire ?"
        text="Parlez-moi de votre activité : je vous propose une solution adaptée et un devis clair."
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
