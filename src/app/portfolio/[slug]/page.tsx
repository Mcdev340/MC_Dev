import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { getProjectBySlug, getAllProjectSlugs } from "@/data/projects";
import { getTestimonialForProject } from "@/data/testimonials";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { Icon } from "@/components/ui/Icon";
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

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const testimonial = getTestimonialForProject(project.slug);

  return (
    <>
      {/* En-tête */}
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page max-w-6xl py-10 sm:py-14 space-y-6">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            ← Toutes les réalisations
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <ProjectBadge badge={project.badge} />
            <span className="text-sm text-slate-500">{project.category}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
            {project.tagline}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              Voir le site en ligne
              <Icon name="external" className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>

      <div className="container-page max-w-6xl space-y-12 md:space-y-16 py-12 md:py-16">
        {/* Image principale */}
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
            <ProjectImage
              src={project.hero}
              alt={project.title}
              className="object-contain object-top"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
            />
          </div>
        </Reveal>

        {/* Problème / solution */}
        <section className="grid gap-6 md:grid-cols-2" aria-label="Le problème et la solution">
          <Reveal className="h-full">
            <div className="card h-full p-6 md:p-8 space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-cta-dark">
                Le problème
              </h2>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">{project.problem}</p>
            </div>
          </Reveal>
          <Reveal delay={100} className="h-full">
            <div className="card h-full p-6 md:p-8 space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
                La solution
              </h2>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line">{project.solution}</p>
            </div>
          </Reveal>
        </section>

        {/* Résultats */}
        <section className="space-y-5" aria-labelledby="resultats-heading">
          <h2 id="resultats-heading" className="section-title">
            Résultats
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.results.map((r) => (
              <li key={r} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 leading-relaxed">
                <Icon name="trending-up" className="h-5 w-5 shrink-0 mt-0.5 text-success" />
                {r}
              </li>
            ))}
          </ul>
        </section>

        {/* Témoignage */}
        {testimonial && (
          <Reveal>
            <figure className="rounded-2xl bg-accent p-8 sm:p-10 text-white">
              <blockquote className="text-lg sm:text-xl leading-relaxed">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 font-semibold">
                {testimonial.author}
                <span className="font-normal text-blue-200">
                  {" "}
                  · {testimonial.role}, {testimonial.company}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        )}

        {/* Galerie */}
        {project.images.length > 0 && (
          <section className="space-y-6" aria-labelledby="galerie-heading">
            <h2 id="galerie-heading" className="section-title">
              Aperçu du projet
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.images.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft"
                >
                  <ProjectImage
                    src={src}
                    alt={`${project.title} – capture ${i + 1}`}
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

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
