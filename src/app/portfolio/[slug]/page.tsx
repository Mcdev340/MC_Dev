import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";
import { getProjectBySlug, getAllProjectSlugs, categoryToSlug } from "@/data/projects";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectVideoPlayer } from "@/components/portfolio/ProjectVideoPlayer";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet non trouvé" };
  return {
    title: `${project.title} – Portfolio`,
    description: project.solution,
    openGraph: {
      title: `${project.title} | Moussa Corréa`,
      description: project.solution,
      images: [project.hero],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const displayImages = project.images;
  const hasVideo = Boolean(project.video && project.video.trim());

  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page max-w-6xl mx-auto space-y-12 md:space-y-16">
        {/* Lien retour vers la page du domaine (catégorie) */}
        <div>
          <Link
            href={`/portfolio?domaine=${categoryToSlug(project.category)}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-base font-medium text-accent-soft transition-colors hover:bg-white/10 hover:text-white/90"
          >
            ← Retour au portfolio · {project.category}
          </Link>
        </div>

        {/* 1. HERO — grande image pleine largeur + overlay sombre */}
        <header className="relative w-full overflow-hidden rounded-2xl border border-white/5 bg-primary shadow-soft">
          <div className="relative aspect-[2/1] w-full min-h-[240px]">
            <ProjectImage
              src={project.hero}
              alt={project.title}
              className="object-contain object-top"
              sizes="(max-width: 1024px) 100vw, 1152px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {project.title}
              </h1>
              <p className="mt-2 text-base md:text-lg text-white/90 max-w-2xl">
                {project.tagline}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* 2. CONTEXTE — deux colonnes : Problem | Solution */}
        <section
          className="grid gap-6 md:grid-cols-2"
          aria-labelledby="contexte-heading"
        >
          <h2 id="contexte-heading" className="sr-only">
            Contexte
          </h2>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
              Problématique
            </h3>
            <p className="text-base text-white/70 leading-relaxed whitespace-pre-line">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-soft">
              Solution
            </h3>
            <p className="text-base text-white/70 leading-relaxed whitespace-pre-line">
              {project.solution}
            </p>
          </div>
        </section>

        {/* 3. GALERIE — 4 à 6 images */}
        {displayImages.length > 0 && (
          <section className="space-y-6" aria-labelledby="galerie-heading">
            <h2 id="galerie-heading" className="font-display text-xl font-semibold">
              Aperçu du projet
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {displayImages.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/5 bg-primary shadow-lg flex items-center justify-center"
                >
                  <ProjectImage
                    src={src}
                    alt={`${project.title} – visuel ${i + 1}`}
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. VIDÉO — une seule si elle existe (chargée uniquement au clic) */}
        {hasVideo && project.video && project.video.trim() && (
          <section className="space-y-4" aria-labelledby="video-heading">
            <h2 id="video-heading" className="font-display text-xl font-semibold">
              Démonstration
            </h2>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-primary shadow-lg aspect-video w-full">
              <ProjectVideoPlayer src={project.video} title={`Vidéo ${project.title}`} />
            </div>
          </section>
        )}

        {/* 5. STACK TECHNIQUE — badges */}
        <section className="space-y-4" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="font-display text-xl font-semibold">
            Stack technique
          </h2>
          <div className="flex flex-wrap gap-3">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 6. RÉSULTATS — checklist */}
        <section className="space-y-4" aria-labelledby="resultats-heading">
          <h2 id="resultats-heading" className="font-display text-xl font-semibold">
            Résultats
          </h2>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
            <ul className="space-y-3">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-3 text-base text-white/80">
                  <span className="text-accent-soft mt-0.5 shrink-0" aria-hidden>
                    ✔
                  </span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. CTA FINAL */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-lg font-semibold text-white">
              Vous avez un projet similaire ?
            </p>
            <p className="text-base text-white/70 leading-relaxed">
              Discutons de votre besoin.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            → {CTA_PRIMARY_LABEL}
          </Link>
        </div>
      </div>
    </div>
  );
}
