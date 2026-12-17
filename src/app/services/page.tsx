import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { services, type Service } from "@/data/services";
import { pricingItems, type PricingItem } from "@/data/pricing";
import { categoryToSlug, getVisibleProjects, type ProjectData } from "@/data/projects";
import { processCommitments, processSteps } from "@/data/process";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Services – Sites web, applications mobiles, automatisation et IA",
  description:
    "Développement web, développement mobile, automatisation et intelligence artificielle à Dakar : des outils numériques simples qui font gagner du temps et des clients.",
};

/** Liens de chaque service vers la page Tarifs et vers les réalisations. */
type ServiceLinks = {
  /** Formules de la page Tarifs qui relèvent de ce service. */
  offerIds: string[];
  /** Ancre du groupe correspondant sur la page Tarifs. */
  tarifsAnchor: string;
  /** Catégorie du portfolio qui illustre ce service. */
  portfolioCategory: ProjectData["category"];
};

const SERVICE_LINKS: Record<Service["id"], ServiceLinks> = {
  web: {
    offerIds: ["site-essentiel", "site-business", "ecommerce", "application-web"],
    tarifsAnchor: "visibilite",
    portfolioCategory: "Sites web professionnels",
  },
  mobile: {
    offerIds: ["application-mobile", "application-web"],
    tarifsAnchor: "sur-mesure",
    portfolioCategory: "Applications métier",
  },
  ia: {
    offerIds: ["assistant-whatsapp", "automatisation"],
    tarifsAnchor: "ia",
    portfolioCategory: "Automatisation & IA",
  },
};

/** Formule qui combine plusieurs services. */
const PACK_ID = "pack-presence";

const visibleProjects = getVisibleProjects();

function findOffer(id: string): PricingItem {
  const offer = pricingItems.find((item) => item.id === id);
  if (!offer) throw new Error(`Formule introuvable dans pricing.ts : ${id}`);
  return offer;
}

function priceLabel({ price }: PricingItem): string {
  const amount = price.period ? `${price.amount} ${price.period}` : price.amount;
  return price.from ? `dès ${amount}` : amount;
}

function countProjects(category: ProjectData["category"]): number {
  return visibleProjects.filter((project) => project.category === category).length;
}

/* ------------------------------------------------------------------ */

function ServicesNav() {
  return (
    <nav aria-label="Les services">
      <ul className="grid gap-2 text-left sm:grid-cols-3 sm:gap-3">
        {services.map((service) => (
          <li key={service.id}>
            <a
              href={`#${service.id}`}
              className="group flex h-full items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur-sm transition hover:bg-white/15 hover:ring-white/30 sm:flex-col sm:items-stretch sm:p-5"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-gold">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                <span className="font-display font-bold">{service.shortName}</span>
              </span>
              <span className="hidden text-sm leading-relaxed text-blue-100 sm:block">
                {service.summary}
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-gold sm:ml-0 sm:mt-auto">
                <span className="sr-only sm:not-sr-only">Voir le détail</span>
                <Icon
                  name="arrow-right"
                  className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-0.5"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function IntroItem({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <Icon name={icon} className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <div className="mt-1 leading-relaxed text-slate-600">{children}</div>
      </div>
    </div>
  );
}

function ResultBox({ result }: { result: string }) {
  return (
    <div className="mt-auto flex gap-4 rounded-r-2xl border-l-4 border-success bg-success/10 p-5">
      <Icon name="trending-up" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Le résultat
        </p>
        <p className="mt-1 font-semibold leading-relaxed text-slate-900">{result}</p>
      </div>
    </div>
  );
}

/** Colonne de gauche : elle s'étire à la hauteur de la carte, le résultat reste en bas. */
function ServiceIntro({ service, position }: { service: Service; position: number }) {
  return (
    <Reveal className="flex h-full flex-col gap-7">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-lift">
          <Icon name={service.icon} className="h-7 w-7" />
        </span>
        <p className="text-sm font-semibold uppercase tracking-wide text-cta-dark">
          Service {position} sur {services.length}
        </p>
      </div>

      <div>
        <h2 id={`${service.id}-titre`} className="section-title">
          {service.name}
        </h2>
        <p className="mt-3 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
          {service.tagline}
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">{service.context}</p>
      </div>

      <IntroItem icon="user" title="Pour qui ?">
        <p>{service.forWho}</p>
      </IntroItem>

      <IntroItem icon="sparkles" title="Par exemple">
        <ul className="mt-2 space-y-2">
          {service.examples.map((example) => (
            <li key={example} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cta" />
              {example}
            </li>
          ))}
        </ul>
      </IntroItem>

      <ResultBox result={service.result} />
    </Reveal>
  );
}

function DetailBlock({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function ServiceOffers({ links }: { links: ServiceLinks }) {
  const offers = links.offerIds.map(findOffer);
  return (
    <DetailBlock
      title="Les formules"
      action={
        <Link
          href={`/tarifs#${links.tarifsAnchor}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-accent transition-all hover:gap-2"
        >
          Voir les tarifs
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      }
    >
      <ul className="divide-y divide-slate-200 rounded-xl ring-1 ring-slate-200">
        {offers.map((offer) => (
          <li key={offer.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <span className="min-w-0">
              <span className="block font-medium text-slate-800">{offer.title}</span>
              <span className="block text-xs text-slate-500">{offer.delay}</span>
            </span>
            {offer.price.from ? (
              <span className="shrink-0 text-sm font-bold text-accent">{priceLabel(offer)}</span>
            ) : (
              <span className="shrink-0 rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                {priceLabel(offer)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </DetailBlock>
  );
}

function ServiceDetail({ service }: { service: Service }) {
  const links = SERVICE_LINKS[service.id];
  const projectCount = countProjects(links.portfolioCategory);
  return (
    <Reveal delay={100} className="h-full">
      <div className="card flex h-full flex-col gap-8 p-6 sm:p-8">
        <DetailBlock title="Ce que vous obtenez">
          <ul className="space-y-3">
            {service.deliverables.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-slate-700">
                <Icon name="check-circle" className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </DetailBlock>

        {service.included && (
          <DetailBlock title="Inclus">
            <ul className="flex flex-wrap gap-2">
              {service.included.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-accent/5 px-3 py-1.5 text-sm font-medium text-accent ring-1 ring-accent/15"
                >
                  {item}
                </li>
              ))}
            </ul>
          </DetailBlock>
        )}

        <ServiceOffers links={links} />

        <div className="mt-auto flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.service(service.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Demander un devis
            <Icon name="arrow-right" className="h-5 w-5" />
          </a>
          {projectCount > 0 && (
            <Link
              href={`/portfolio?domaine=${categoryToSlug(links.portfolioCategory)}`}
              className="btn-ghost"
            >
              Voir {projectCount} réalisation{projectCount > 1 ? "s" : ""}
            </Link>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function ServiceSection({ service, position }: { service: Service; position: number }) {
  const isAlternate = position % 2 === 0;
  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-titre`}
      className={`section scroll-mt-16 ${isAlternate ? "border-y border-slate-200 bg-white" : ""}`}
    >
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <ServiceIntro service={service} position={position} />
        <ServiceDetail service={service} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function PackPrice({ pack }: { pack: PricingItem }) {
  return (
    <div className="hero-gradient rounded-2xl p-6 text-center text-white shadow-lift lg:min-w-[18rem]">
      {pack.price.from && <p className="text-sm text-blue-100">À partir de</p>}
      <p className="mt-1 font-display text-3xl font-extrabold text-gold">{pack.price.amount}</p>
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm text-blue-50">
        <Icon name="clock" className="h-4 w-4" />
        {pack.delay}
      </p>
      <Link href="/tarifs#visibilite" className="btn-primary mt-5 w-full">
        Voir le pack
      </Link>
    </div>
  );
}

function PackSection() {
  const pack = findOffer(PACK_ID);
  return (
    <section className="section border-y border-slate-200 bg-white">
      <div className="container-page">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl bg-accent/5 p-6 ring-1 ring-accent/10 sm:p-10 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-wide text-cta-dark">
                Combiner les services
              </p>
              <h2 className="section-title">Le site et l&apos;assistant WhatsApp, ensemble.</h2>
              <p className="section-lead">
                Vos clients vous trouvent sur Google, et l&apos;assistant leur répond même la nuit.
                C&apos;est le {pack.title}.
              </p>
              <ul aria-label={`Contenu du ${pack.title}`} className="flex flex-wrap items-center gap-2 pt-2">
                {pack.features.map((feature, i) => (
                  <li key={feature} className="flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden className="font-display text-lg font-bold text-accent">
                        +
                      </span>
                    )}
                    <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-accent shadow-sm ring-1 ring-accent/15">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <PackPrice pack={pack} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Commitments() {
  return (
    <section className="section">
      <div className="container-page space-y-10">
        <Reveal className="space-y-3 text-center">
          <h2 className="section-title">Quel que soit le service</h2>
          <p className="section-lead mx-auto">La même méthode, du premier échange à la livraison.</p>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processCommitments.map((commitment, i) => (
            <li key={commitment.text}>
              <Reveal delay={i * 80} className="h-full">
                <div className="card flex h-full flex-col gap-4 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
                    <Icon name={commitment.icon} className="h-5 w-5" />
                  </span>
                  <p className="font-medium leading-relaxed text-slate-700">{commitment.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="text-center">
          <Link href="/processus" className="btn-ghost">
            Voir les {processSteps.length} étapes du processus
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function ServicesPage() {
  return (
    <>
      <PageHero
        icon="briefcase"
        eyebrow="Services"
        title={
          <>
            Trois expertises, un seul objectif :{" "}
            <span className="text-gold">faire grandir votre activité.</span>
          </>
        }
        lead="Vous pouvez choisir un service, ou les combiner."
      >
        <ServicesNav />
      </PageHero>

      {services.map((service, i) => (
        <ServiceSection key={service.id} service={service} position={i + 1} />
      ))}

      <PackSection />
      <Commitments />

      <CtaBanner
        title="Vous ne savez pas par où commencer ?"
        text="Décrivez-moi votre activité en 2 minutes sur WhatsApp, je vous dis ce qui vous apportera le plus de résultats."
      >
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {CTA.whatsapp}
        </a>
        <Link href="/contact#formulaire" className="btn-ghost-light">
          {CTA.quote}
        </Link>
      </CtaBanner>
    </>
  );
}
