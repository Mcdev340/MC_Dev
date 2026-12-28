import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import type { Lang, Translator } from "@/lib/i18n";
import {
  categoryLabel,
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
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { lang, t } = await getT();
  const project = getProjectBySlug(slug, lang);
  if (!project) return { title: t("Projet non trouvé", "Project not found") };
  return pageMetadata({
    lang,
    path: `/portfolio/${project.slug}`,
    title: `${project.title} – ${categoryLabel(project.category, lang)}`,
    description: project.tagline,
    image: project.shareImage
      ? { url: project.shareImage, width: 1200, height: 630, alt: project.title }
      : undefined,
  });
}

/** Haut de page bleu nuit : retour, nature du projet, titre et actions. */
/** Ce dont les sections ont besoin pour la langue choisie. */
type Ctx = { lang: Lang; t: Translator };

function ProjectHero({ project, ctx }: { project: ProjectData; ctx: Ctx }) {
  const { lang, t } = ctx;
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-neon/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" aria-hidden />

      <div className="container-page relative pb-40 pt-10 sm:pb-56 sm:pt-14">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20 transition hover:bg-white/20"
          >
            <Icon name="arrow-right" className="h-4 w-4 rotate-180" />
            {t("Toutes les réalisations", "All projects")}
          </Link>
          <div className="mt-6 flex justify-center motion-safe:animate-fade-up">
            <p className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-surface py-1.5 pl-1.5 pr-4 text-sm font-medium text-slate-600 shadow-soft">
              <ProjectBadge badge={project.badge} lang={lang} />
              {categoryLabel(project.category, lang)}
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
                {t("Voir le site en ligne", "Visit the live website")}
                <Icon name="external" className="h-4 w-4" />
              </a>
            )}
            <a
              href={whatsappLink(getWhatsappMessages(lang).project(project.title))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <Icon name="message" className="h-4 w-4" />
              {t("Un projet comme celui-ci ?", "A project like this one?")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Capture principale, posée à cheval sur le haut de page. */
function HeroScreenshot({ project, address, t }: { project: ProjectData; address: string; t: Translator }) {
  return (
    <div className="container-page relative z-10 -mt-32 sm:-mt-44">
      <div className="mx-auto max-w-5xl motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
        <BrowserFrame address={address} className="rounded-2xl shadow-card-photo">
          <div className="relative aspect-[2/1] bg-slate-100">
            <ProjectImage
              src={project.hero}
              alt={t(`Page d'accueil du projet ${project.title}`, `Home page of the ${project.title} project`)}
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
function ProjectFacts({ project, domain, ctx }: { project: ProjectData; domain: string | null; ctx: Ctx }) {
  const { lang, t } = ctx;
  const facts: Fact[] = [
    { icon: "monitor", label: t("Type de projet", "Project type"), content: categoryLabel(project.category, lang) },
    { icon: "briefcase", label: t("Nature", "Kind"), content: <ProjectBadge badge={project.badge} lang={lang} /> },
    {
      icon: "code",
      label: t("Technologies", "Technologies"),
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
      label: t("En ligne", "Live"),
      content:
        project.liveUrl && domain ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">
            {domain}
            <Icon name="external" className="h-4 w-4" />
          </a>
        ) : (
          <span className="text-slate-500">{t("Pas de version publique", "No public version")}</span>
        ),
    },
  ];

  return (
    <section aria-label={t("Fiche du projet", "Project details")} className="container-page pt-10 sm:pt-14">
      <dl className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="rounded-2xl border border-slate-200 bg-surface p-5">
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
function ProjectStory({ project, t }: { project: ProjectData; t: Translator }) {
  const parts: { step: string; label: string; icon: IconName; text: string; tone: string }[] = [
    { step: "01", label: t("Le problème", "The problem"), icon: "search", text: project.problem, tone: "bg-cta/10 text-cta-strong" },
    { step: "02", label: t("La solution", "The solution"), icon: "sparkles", text: project.solution, tone: "bg-accent/10 text-accent" },
  ];

  return (
    <section className="section" aria-label={t("Le problème et la solution", "The problem and the solution")}>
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
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{part.step}</p>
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

function TestimonialCard({ testimonial, t }: { testimonial: Testimonial; t: Translator }) {
  return (
    <figure className="hero-gradient relative overflow-hidden rounded-3xl p-8 text-white shadow-lift sm:p-10">
      <span className="pointer-events-none absolute -top-6 right-6 font-display text-[9rem] leading-none text-white/10" aria-hidden>
        “
      </span>
      <p className="relative text-xs font-semibold uppercase tracking-wider text-neon">{t("Ce qu'en dit le client", "What the client says")}</p>
      <blockquote className="relative mt-4 text-lg font-medium leading-relaxed sm:text-xl">
        {t(`« ${testimonial.quote} »`, `“${testimonial.quote}”`)}
      </blockquote>
      <figcaption className="relative mt-8 flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neon font-display font-bold text-[#0f172a]" aria-hidden>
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
function ProjectResults({
  results,
  testimonial,
  t,
}: {
  results: string[];
  testimonial?: Testimonial;
  t: Translator;
}) {
  return (
    <section className="section border-y border-slate-200 bg-surface/60 dark:bg-surface/40" aria-labelledby="resultats-heading">
      <div className="container-page">
        <div className={`mx-auto grid max-w-5xl gap-10 ${testimonial ? "lg:grid-cols-2 lg:items-center" : ""}`}>
          <div className="space-y-6">
            <Reveal>
              <h2 id="resultats-heading" className="section-title">
                {t("Résultats", "Results")}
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
              <TestimonialCard testimonial={testimonial} t={t} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

function GallerySection({
  project,
  images,
  address,
  t,
}: {
  project: ProjectData;
  images: string[];
  address: string;
  t: Translator;
}) {
  return (
    <section className="section" aria-labelledby="galerie-heading">
      <div className="container-page">
        <div className="mx-auto max-w-5xl space-y-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="galerie-heading" className="section-title">
                {t("Aperçu du projet", "Project preview")}
              </h2>
              <p className="mt-2 text-slate-500">
                {t("Cliquez sur une capture pour l'agrandir.", "Click a screenshot to enlarge it.")}
              </p>
            </div>
            <span className="text-sm font-medium text-slate-500">
              {t(`${images.length} captures`, `${images.length} screenshots`)}
            </span>
          </Reveal>
          <ProjectGallery images={images} title={project.title} address={address} />
        </div>
      </div>
    </section>
  );
}

/** Liens vers la réalisation précédente et la suivante (dans l'ordre de la page Réalisations). */
function ProjectNav({ current, ctx }: { current: ProjectData; ctx: Ctx }) {
  const { lang, t } = ctx;
  const list = getVisibleProjects(lang);
  const i = list.findIndex((p) => p.slug === current.slug);
  if (i === -1 || list.length < 2) return null;

  const prev = list[(i - 1 + list.length) % list.length];
  const next = list[(i + 1) % list.length];
  const links = [
    ...(prev.slug !== next.slug ? [{ project: prev, label: t("Projet précédent", "Previous project"), isNext: false }] : []),
    { project: next, label: t("Projet suivant", "Next project"), isNext: true },
  ];

  return (
    <nav aria-label={t("Autres réalisations", "Other projects")} className="border-t border-slate-200 bg-surface">
      <div className="container-page py-10">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {links.map(({ project, label, isNext }) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className={`group flex items-center gap-4 rounded-2xl border border-slate-200 bg-background p-3 pr-5 transition hover:border-accent/30 hover:bg-surface hover:shadow-soft ${
                isNext ? "sm:col-start-2 sm:flex-row-reverse sm:pl-5 sm:pr-3 sm:text-right" : ""
              }`}
            >
              <span className="relative aspect-[2/1] w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                <ProjectImage src={project.cover} alt="" className="object-cover object-top" sizes="112px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-500 ${isNext ? "sm:justify-end" : ""}`}>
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
  const { lang, t } = await getT();
  const ctx: Ctx = { lang, t };
  const CTA = getCta(lang);
  const project = getProjectBySlug(slug, lang);
  if (!project) notFound();

  const testimonial = getTestimonialForProject(project.slug, lang);
  const domain = displayDomain(project.liveUrl);
  const address = domain ?? project.title;
  // La capture principale est déjà en haut : on ne la répète pas dans la galerie.
  const galleryImages = project.images.filter((src) => src !== project.hero);

  return (
    <>
      <BreadcrumbJsonLd
        lang={lang}
        trail={[
          { name: t("Réalisations", "Work"), path: "/portfolio" },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ]}
      />
      <ProjectHero project={project} ctx={ctx} />
      <HeroScreenshot project={project} address={address} t={t} />
      <ProjectFacts project={project} domain={domain} ctx={ctx} />
      <ProjectStory project={project} t={t} />
      <ProjectResults results={project.results} testimonial={testimonial} t={t} />
      {galleryImages.length > 0 && (
        <GallerySection project={project} images={galleryImages} address={address} t={t} />
      )}
      <ProjectNav current={project} ctx={ctx} />

      <CtaBanner
        title={t("Vous voulez un projet comme celui-ci ?", "Want a project like this one?")}
        text={t(
          "Écrivez-moi sur WhatsApp : je vous réponds sous 24 h avec une proposition claire.",
          "Message me on WhatsApp: I'll reply within 24 h with a clear proposal.",
        )}
      >
        <a
          href={whatsappLink(getWhatsappMessages(lang).project(project.title))}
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
