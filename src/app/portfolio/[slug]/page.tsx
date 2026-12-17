import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import {
  getAllProjectSlugs,
  getProjectBySlug,
  getVisibleProjects,
  type ProjectData,
} from "@/data/projects";
import { getTestimonialForProject, type Testimonial } from "@/data/testimonials";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { BrowserFrame, displayDomain } from "@/components/portfolio/BrowserFrame";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet non trouvé" };
  return {
    title: `${project.title} – Réalisation`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} | MC Dev`,
      description: project.tagline,
      images: [project.hero],
    },
  };
}

/** Haut de page bleu nuit : retour, nature du projet, titre et actions. */
function ProjectHero({ project }: { project: ProjectData }) {
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" aria-hidden />

      <div className="container-page relative pb-40 pt-10 sm:pb-56 sm:pt-14">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20 transition hover:bg-white/20"
          >
            <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
            Toutes les réalisations
          </Link>
          <div className="mt-6 flex justify-center motion-safe:animate-fade-up">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-medium text-slate-600 shadow-soft">
              <ProjectBadge badge={project.badge} />
              {project.category}
            </p>
          </div>
          <h1 className="mt-5 font-display text-4xl sm:text-6xl font-extrabold tracking-tight motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
            {project.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            {project.tagline}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Voir le site en ligne
                <Icon name="external" className="h-4 w-4" />
              </a>
            )}
            <a
              href={whatsappLink(WHATSAPP_MESSAGES.project(project.title))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <Icon name="message" className="h-4 w-4" />
              Un projet comme celui-ci ?
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Capture principale, posée à cheval sur le haut de page. */
function HeroScreenshot({ project, address }: { project: ProjectData; address: string }) {
  return (
    <div className="container-page relative z-10 -mt-32 sm:-mt-44">
      <div className="mx-auto max-w-5xl motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
        <BrowserFrame address={address} className="rounded-2xl shadow-card-photo">
          <div className="relative aspect-[2/1] bg-slate-100">
            <ProjectImage
              src={project.hero}
              alt={`Page d'accueil du projet ${project.title}`}
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>
        </BrowserFrame>
      </div>
    </div>
  );
}

type Fact = { icon: IconName; label: string; content: ReactNode };

/** Fiche du projet : type, nature, technologies, version en ligne. */
function ProjectFacts({ project, domain }: { project: ProjectData; domain: string | null }) {
  const facts: Fact[] = [
    { icon: "monitor", label: "Type de projet", content: project.category },
    { icon: "briefcase", label: "Nature", content: <ProjectBadge badge={project.badge} /> },
    {
      icon: "code",
      label: "Technologies",
      content: (
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-md bg-slate-100 px-2 py-0.5 text-sm text-slate-700">
              {tech}
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: "eye",
      label: "En ligne",
      content:
        project.liveUrl && domain ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">
            {domain}
            <Icon name="external" className="h-4 w-4" />
          </a>
        ) : (
          <span className="text-slate-500">Pas de version publique</span>
        ),
    },
  ];

  return (
    <section aria-label="Fiche du projet" className="container-page pt-10 sm:pt-14">
      <dl className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon name={fact.icon} className="h-4 w-4" />
              </span>
              {fact.label}
            </dt>
            <dd className="mt-3 font-medium text-slate-900">{fact.content}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Le problème puis la solution, côte à côte sur grand écran. */
function ProjectStory({ project }: { project: ProjectData }) {
  const parts: { step: string; label: string; icon: IconName; text: string; tone: string }[] = [
    { step: "01", label: "Le problème", icon: "search", text: project.problem, tone: "bg-cta/10 text-cta" },
    { step: "02", label: "La solution", icon: "sparkles", text: project.solution, tone: "bg-accent/10 text-accent" },
  ];

  return (
    <section className="section" aria-label="Le problème et la solution">
      <div className="container-page">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {parts.map((part, i) => (
            <Reveal key={part.step} delay={i * 100} className="h-full">
              <article className="card h-full p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${part.tone}`}>
                    <Icon name={part.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{part.step}</p>
                    <h2 className="font-display text-xl font-bold text-slate-900">{part.label}</h2>
                  </div>
                </div>
                <p className="mt-5 whitespace-pre-line leading-relaxed text-slate-700">{part.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="hero-gradient relative overflow-hidden rounded-3xl p-8 text-white shadow-lift sm:p-10">
      <span className="pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none text-white/10" aria-hidden>
        “
      </span>
      <p className="relative text-xs font-semibold uppercase tracking-wider text-gold">Ce qu&apos;en dit le client</p>
      <blockquote className="relative mt-4 text-lg font-medium leading-relaxed sm:text-xl">
        « {testimonial.quote} »
      </blockquote>
      <figcaption className="relative mt-8 flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold font-display font-bold text-slate-900" aria-hidden>
          {initials(testimonial.author)}
        </span>
        <span>
          <span className="block font-semibold">{testimonial.author}</span>
          <span className="block text-sm text-blue-100">
            {testimonial.role}, {testimonial.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Résultats, avec le témoignage du client à côté s'il existe. */
function ProjectResults({ results, testimonial }: { results: string[]; testimonial?: Testimonial }) {
  return (
    <section className="section border-y border-slate-200 bg-white" aria-labelledby="resultats-heading">
      <div className="container-page">
        <div className={`mx-auto grid max-w-5xl gap-10 ${testimonial ? "lg:grid-cols-2 lg:items-center" : ""}`}>
          <div className="space-y-6">
            <Reveal>
              <h2 id="resultats-heading" className="section-title">
                Résultats
              </h2>
            </Reveal>
            <ul className={`grid gap-3 ${testimonial ? "" : "sm:grid-cols-2"}`}>
              {results.map((result, i) => (
                <li key={result}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="flex h-full gap-3 rounded-2xl border border-slate-200 bg-background p-4 leading-relaxed text-slate-700">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                        <Icon name="check" className="h-4 w-4" />
                      </span>
                      {result}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          {testimonial && (
            <Reveal delay={150}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

function GallerySection({ project, images, address }: { project: ProjectData; images: string[]; address: string }) {
  return (
    <section className="section" aria-labelledby="galerie-heading">
      <div className="container-page">
        <div className="mx-auto max-w-5xl space-y-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="galerie-heading" className="section-title">
                Aperçu du projet
              </h2>
              <p className="mt-2 text-slate-500">Cliquez sur une capture pour l&apos;agrandir.</p>
            </div>
            <span className="text-sm font-medium text-slate-500">{images.length} captures</span>
          </Reveal>
          <ProjectGallery images={images} title={project.title} address={address} />
        </div>
      </div>
    </section>
  );
}

/** Liens vers la réalisation précédente et la suivante (dans l'ordre de la page Réalisations). */
function ProjectNav({ current }: { current: ProjectData }) {
  const list = getVisibleProjects();
  const i = list.findIndex((p) => p.slug === current.slug);
  if (i === -1 || list.length < 2) return null;

  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const links = [
    ...(prev.slug !== next.slug ? [{ project: prev, label: "Projet précédent", isNext: false }] : []),
    { project: next, label: "Projet suivant", isNext: true },
  ];

  return (
    <nav aria-label="Autres réalisations" className="border-t border-slate-200 bg-white">
      <div className="container-page py-10">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {links.map(({ project, label, isNext }) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className={`group flex items-center gap-4 rounded-2xl border border-slate-200 bg-background p-3 pr-5 transition hover:border-accent/30 hover:bg-white hover:shadow-soft ${
                isNext ? "sm:col-start-2 sm:flex-row-reverse sm:pl-5 sm:pr-3 sm:text-right" : ""
              }`}
            >
              <span className="relative aspect-[2/1] w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                <ProjectImage src={project.cover} alt="" className="object-cover object-top" sizes="112px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-400 ${isNext ? "sm:justify-end" : ""}`}>
                  {!isNext && <Icon name="arrow-right" className="h-3.5 w-3.5 rotate-180" />}
                  {label}
                  {isNext && <Icon name="arrow-right" className="h-3.5 w-3.5" />}
                </span>
                <span className="mt-1 block truncate font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-accent">
                  {project.title}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const testimonial = getTestimonialForProject(project.slug);
  const domain = displayDomain(project.liveUrl);
  const address = domain ?? project.title;
  // La capture principale est déjà en haut : on ne la répète pas dans la galerie.
  const galleryImages = project.images.filter((src) => src !== project.hero);

  return (
    <>
      <ProjectHero project={project} />
      <HeroScreenshot project={project} address={address} />
      <ProjectFacts project={project} domain={domain} />
      <ProjectStory project={project} />
      <ProjectResults results={project.results} testimonial={testimonial} />
      {galleryImages.length > 0 && (
        <GallerySection project={project} images={galleryImages} address={address} />
      )}
      <ProjectNav current={project} />

      <CtaBanner
        title="Vous voulez un projet comme celui-ci ?"
        text="Écrivez-moi sur WhatsApp : je vous réponds sous 24 h avec une proposition claire."
      >
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.project(project.title))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {CTA.whatsapp}
        </a>
        <Link href="/contact" className="btn-ghost-light">
          {CTA.discuss}
        </Link>
      </CtaBanner>
    </>
  );
}
