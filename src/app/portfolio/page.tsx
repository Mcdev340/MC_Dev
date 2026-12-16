import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { getVisibleProjects, slugToCategory } from "@/data/projects";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Réalisations – Sites, applications et automatisations",
  description:
    "Sites web, applications et automatisations réalisés par MC Dev à Dakar. Chaque projet indique s'il s'agit d'un projet client, pilote ou personnel.",
};

type Props = { searchParams: Promise<{ domaine?: string }> };

export default async function PortfolioPage({ searchParams }: Props) {
  const { domaine } = await searchParams;
  const initialCategory = domaine ? slugToCategory(domaine) : null;

  return (
    <>
      <PageHeader
        eyebrow="Réalisations"
        title="Des projets concrets, que vous pouvez vérifier."
        lead="Chaque réalisation indique honnêtement s'il s'agit d'un projet client, d'un projet pilote ou d'un projet personnel. Les projets en ligne sont présentés en premier."
      />

      <section className="section">
        <div className="container-page">
          <PortfolioGrid
            projects={getVisibleProjects()}
            initialFilter={initialCategory ?? undefined}
          />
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
