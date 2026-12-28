import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EMAIL, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getVisibleProjects, type ProjectData } from "@/data/projects";
import { getProfile, type Expertise, type Figure, type TimelineItem } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import type { Lang, Translator } from "@/lib/i18n";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { FeaturedProjectCard } from "@/components/portfolio/FeaturedProjectCard";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import { Marquee } from "@/components/ui/Marquee";
import { RotatingWords } from "@/components/ui/RotatingWords";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { ExpertiseCards } from "@/components/profile/ExpertiseCards";
import { HomeTour } from "@/components/tour/HomeTour";
import { getSiteDescription, getSiteTitle, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/",
    absoluteTitle: true,
    title: getSiteTitle(t),
    description: getSiteDescription(t),
  });
}

const PROJECT_STACK_PREVIEW = 4;

/* ------------------------------------------------------------------ */

function Hero({ lang, t, roles }: { lang: Lang; t: Translator; roles: string[] }) {
  const words = <RotatingWords words={roles} className="text-gradient" />;
  return (
    <section
      data-tour-entry
      className="hero-gradient on-dark relative isolate z-20 flex min-h-[calc(100svh-4rem)] items-center overflow-hidden text-white"
    >
      <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden />
      <HeroCanvas className="absolute inset-0 -z-10" />
      {/* Voile pour garder le texte lisible par-dessus la 3D */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070a1f]/10 via-[#070a1f]/55 to-[#070a1f]/95 lg:bg-gradient-to-r lg:from-[#070a1f]/90 lg:via-[#070a1f]/35 lg:to-transparent"
        aria-hidden
      />

      <div className="container-page relative py-20 [perspective:1200px] sm:py-24">
        {/* Sur téléphone et tablette, la sphère 3D occupe le haut : le texte commence dessous */}
        <div data-tour-hero className="max-w-2xl space-y-7 max-lg:pt-72 max-sm:pt-[17rem]">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-50 backdrop-blur motion-safe:animate-fade-up">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("Disponible pour de nouveaux projets", "Available for new projects")}
          </p>

          <div className="space-y-4">
            <p className="font-display text-lg font-medium text-blue-100 sm:text-xl motion-safe:animate-fade-up motion-safe:[animation-delay:100ms]">
              {t("Bonjour, je suis", "Hi, I'm")}
            </p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl motion-safe:animate-flip-in motion-safe:[animation-delay:180ms]">
              Moussa Kathieuness <span className="text-gradient">Corréa</span>
            </h1>
            <p className="font-display text-2xl font-semibold text-white sm:text-3xl motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
              {t(<>Développeur {words}</>, <>{words} developer</>)}
            </p>
          </div>

          <p className="max-w-xl text-lg leading-relaxed text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:440ms]">
            {t(
              "Je transforme les problèmes concrets des entreprises en applications web, mobiles et solutions d'IA utiles, performantes et évolutives. Basé à Dakar.",
              "I turn real business problems into useful, fast and scalable web, mobile and AI solutions. Based in Dakar.",
            )}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row motion-safe:animate-fade-up motion-safe:[animation-delay:560ms]">
            <Link href="/portfolio" className="btn-primary group">
              {t("Voir mes projets", "See my projects")}
              <Icon name="arrow-right" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              <Icon name="mail" className="h-5 w-5" />
              {t("Me contacter", "Get in touch")}
            </Link>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:680ms]">
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition hover:text-neon">
                <Icon name="mail" className="h-4 w-4" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(getWhatsappMessages(lang).home)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-neon"
              >
                <Icon name="message" className="h-4 w-4" />
                WhatsApp
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="map-pin" className="h-4 w-4" />
              {t("Dakar, Sénégal", "Dakar, Senegal")}
            </li>
          </ul>
        </div>
      </div>

      {/* Indicateur « faites défiler » */}
      <a
        href="#a-propos"
        data-tour-cue
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-blue-100/80 transition hover:text-white sm:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/30 pt-2">
          <span className="h-2 w-1 rounded-full bg-neon motion-safe:animate-scroll-dot" />
        </span>
        {t("Défiler", "Scroll")}
      </a>
    </section>
  );
}

/** Pièce 1 de la visite : posée sous l'entrée, elle apparaît quand on « sort » de la sphère (voir HomeTour). */
function AboutRoom({ figures, t }: { figures: Figure[]; t: Translator }) {
  return (
    <section
      id="a-propos"
      data-tour-room="about"
      data-tour-enter="flash"
      className="relative z-10 flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center py-16 md:py-10"
    >
      <div
        data-tour-stage
        className="container-page grid items-center gap-14 [perspective:1400px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-20"
      >
        <div data-tour-photo className="mx-auto w-full max-w-sm lg:w-[min(24rem,44vh)]">
          <div className="relative">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-cta/40 via-blue-500/20 to-neon/30 blur-3xl motion-safe:animate-glow"
              aria-hidden
            />
            <TiltCard className="rounded-[2rem]" max={10}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-100 ring-1 ring-slate-200 dark:ring-white/10">
                <Image
                  src="/profile.png"
                  alt="Moussa Kathieuness Corréa"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 384px, 400px"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#070a1f]/70 to-transparent" aria-hidden />
              </div>
              <p className="tilt-pop absolute bottom-10 left-4 lg:-left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f2e]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-lift backdrop-blur">
                <Icon name="map-pin" className="h-4 w-4 text-neon" />
                {t("Dakar, Sénégal", "Dakar, Senegal")}
              </p>
              <p className="tilt-pop absolute -right-4 top-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f2e]/85 px-4 py-2.5 text-sm font-semibold text-white shadow-lift backdrop-blur">
                <Icon name="code" className="h-4 w-4 text-neon" />
                Web · Mobile · {t("IA", "AI")}
              </p>
            </TiltCard>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-5">
            <p data-tour-text className="eyebrow">{t("À propos", "About me")}</p>
            <h2 data-tour-text className="section-title">
              {t("Comprendre avant de développer.", "Understand before building.")}
            </h2>
            <p data-tour-text className="section-lead">
              {t(
                "Technicien supérieur en Analyse de Performance Digitale et développeur full stack, je suis passionné par l'intelligence artificielle, les données et l'automatisation. J'interviens de l'analyse du besoin jusqu'à la mise en production, avec une question en tête : quel problème cherchons-nous vraiment à résoudre ?",
                "A Digital Performance Analysis technician and full stack developer, I'm passionate about artificial intelligence, data and automation. I cover everything from requirements analysis to production, always asking: what problem are we really trying to solve?",
              )}
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-3 sm:gap-4">
            {figures.map((figure) => (
              <div key={figure.label} data-tour-figure className="glass flex flex-col-reverse px-3 py-5 text-center sm:px-5">
                <dt className="mt-1 text-xs text-slate-600 sm:text-sm">{figure.label}</dt>
                <dd className="text-gradient font-display text-3xl font-bold sm:text-4xl">
                  {/* Valeur finale affichée d'office ; la visite la fait compter depuis 0 */}
                  <span data-count={figure.value} data-prefix={figure.prefix} data-suffix={figure.suffix}>
                    {`${figure.prefix ?? ""}${figure.value}${figure.suffix ?? ""}`}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div data-tour-cta>
            <Link href="/parcours" className="btn-ghost group">
              {t("Mon parcours complet", "My full journey")}
              <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Classes communes des pièces : une pièce occupe l'écran, sous l'en-tête. */
const ROOM_CLASS = "relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16 md:py-10";

/** Pièce 2 : Compétences. On y entre par une vague de bandes colorées. */
function SkillsRoom({ expertise, stack, t }: { expertise: Expertise[]; stack: string[]; t: Translator }) {
  return (
    <section id="visite-competences" data-tour-room="skills" data-tour-enter="wave" className={ROOM_CLASS}>
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-cta/10 blur-3xl dark:bg-cta/20" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon/10 blur-3xl" aria-hidden />

      <div data-tour-stage className="container-page relative space-y-10 short:space-y-6 [perspective:1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-4 short:max-w-4xl short:space-y-3">
            <p data-tour-text className="eyebrow">{t("Compétences", "Skills")}</p>
            <h2 data-tour-text className="section-title">
              {t("Des compétences complémentaires pour des solutions complètes.", "Complementary skills for complete solutions.")}
            </h2>
          </div>
          <div data-tour-fade className="shrink-0">
            <Link href="/competences" className="btn-ghost group">
              {t("Toutes mes compétences", "All my skills")}
              <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ExpertiseCards expertise={expertise} tour />

        <div data-tour-fade className="short:hidden">
          <Marquee items={stack} label={t("Technologies utilisées", "Technologies I use")} />
        </div>
      </div>
    </section>
  );
}

/** Pièce 3 : Projets. On y arrive par un tunnel ; la galerie défile de côté. */
function ProjectsRoom({ projects, lang, t }: { projects: ProjectData[]; lang: Lang; t: Translator }) {
  return (
    <section id="visite-projets" data-tour-room="projects" data-tour-enter="tunnel" className={ROOM_CLASS}>
      <div data-tour-stage className="container-page relative space-y-10 short:space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-4">
            <p data-tour-text className="eyebrow">{t("Projets", "Projects")}</p>
            <h2 data-tour-text className="section-title">{t("Réalisations sélectionnées", "Selected work")}</h2>
            <p data-tour-text className="section-lead short:hidden">
              {t(
                "Des projets concrets, du besoin de départ au résultat obtenu.",
                "Real projects, from the initial need to the results achieved.",
              )}
            </p>
          </div>
          <div data-tour-fade className="shrink-0">
            <Link href="/portfolio" className="btn-ghost group">
              {t("Tous les projets", "All projects")}
              <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {projects.length === 1 ? (
          <div className="[perspective:1400px]">
            <div data-tour-card>
              <FeaturedProjectCard project={projects[0]} lang={lang} />
            </div>
          </div>
        ) : (
          <div data-tour-track-wrap className="tour-track-wrap -mx-4 px-4 pb-2 sm:mx-0 sm:px-0">
            <ul data-tour-track className="flex w-max gap-6 [perspective:1400px]">
              {projects.map((project) => (
                <li key={project.id} data-tour-card className="w-[min(80vw,22rem)] shrink-0 snap-start lg:w-[23rem]">
                  <TiltCard className="neon-border h-full rounded-3xl" max={6}>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="glass group flex h-full flex-col overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon"
                    >
                      <div className="relative aspect-[16/10] short:aspect-[16/8] overflow-hidden bg-slate-100">
                        <ProjectImage
                          src={project.cover}
                          alt={project.title}
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 1024px) 80vw, 368px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070a1f]/60 via-transparent to-transparent" aria-hidden />
                      </div>
                      <div className="flex flex-1 flex-col gap-3 p-6">
                        <ProjectBadge badge={project.badge} lang={lang} />
                        <h3 className="font-display text-xl font-bold text-slate-900">{project.title}</h3>
                        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{project.tagline}</p>
                        <ul className="flex flex-1 flex-wrap content-start gap-1.5 pt-1">
                          {project.stack.slice(0, PROJECT_STACK_PREVIEW).map((tech) => (
                            <li key={tech} className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-accent">
                          {t("Voir le projet", "View project")}
                          <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </TiltCard>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** Pièce 4 : Parcours. Un diaphragme s'ouvre ; la ligne du temps se dessine. */
function JourneyRoom({ timeline, t }: { timeline: TimelineItem[]; t: Translator }) {
  return (
    <section id="visite-parcours" data-tour-room="journey" data-tour-enter="iris" className={ROOM_CLASS}>
      <div data-tour-stage className="container-page relative space-y-12 short:space-y-6">
        <div className="max-w-3xl space-y-4">
          <p data-tour-text className="eyebrow">{t("Parcours", "Journey")}</p>
          <h2 data-tour-text className="section-title">
            {t("Des expériences qui construisent mon expertise.", "Experiences that build my expertise.")}
          </h2>
        </div>

        <div className="relative">
          {/* Ligne du temps : horizontale sur grand écran, verticale sur téléphone */}
          <span
            data-tour-line
            className="absolute left-[7px] top-0 h-full w-px origin-top-left bg-gradient-to-b from-cta via-neon to-transparent lg:left-0 lg:top-[7px] lg:h-px lg:w-full lg:bg-gradient-to-r"
            aria-hidden
          />
          <ol className="grid gap-6 pl-8 lg:grid-cols-4 lg:pl-0 lg:pt-10">
            {timeline.map((item) => (
              <li key={`${item.company}-${item.role}`} data-tour-step className="relative">
                <span
                  className={`absolute -left-8 top-6 h-4 w-4 rounded-full ring-4 ring-background lg:-top-10 lg:left-0 ${
                    item.current ? "bg-neon shadow-neon" : "bg-cta"
                  }`}
                  aria-hidden
                />
                <article className={`glass neon-border h-full p-6 ${item.current ? "!border-neon/40" : ""}`}>
                  <div className="mb-3 flex min-h-[1.5rem] flex-wrap items-center justify-between gap-2">
                    {item.period && <p className="text-xs font-bold uppercase tracking-wider text-cta-strong">{item.period}</p>}
                    {item.current && (
                      <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                        {t("En cours", "Current")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{item.role}</h3>
                  <p className="font-semibold text-accent">{item.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div data-tour-fade>
          <Link href="/parcours" className="btn-ghost group">
            {t("Mon parcours complet", "My full journey")}
            <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Pièce 5 : Contact, la sortie. On y arrive par une fente de lumière. */
function ContactRoom({ lang, t }: { lang: Lang; t: Translator }) {
  return (
    <section id="visite-contact" data-tour-room="contact" data-tour-enter="exit" className={ROOM_CLASS}>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cta/15 blur-3xl" aria-hidden />
      {/* Le centrage est porté par le parent : l'animation de rotation remplace le transform */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
        <div className="h-[30rem] w-[30rem] rounded-full border border-dashed border-neon/20 motion-safe:animate-spin-slow" />
      </div>

      <div data-tour-stage className="container-page relative mx-auto max-w-4xl space-y-8 text-center [perspective:1200px]">
        <p data-tour-text className="eyebrow justify-center">{t("Fin de la visite", "End of the tour")}</p>
        <h2 data-tour-text className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          {t(
            <>Et si la prochaine pièce, <span className="text-gradient">c&apos;était votre projet&nbsp;?</span></>,
            <>What if the next room <span className="text-gradient">was your project?</span></>,
          )}
        </h2>
        <p data-tour-text className="section-lead mx-auto">
          {t(
            "Un projet, une idée ou une offre d'emploi : écrivez-moi, je vous réponds sous 24 h.",
            "A project, an idea or a job offer: write to me, I'll reply within 24 hours.",
          )}
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <div data-tour-cta>
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              <Icon name="mail" className="h-5 w-5" />
              {t("Parlons de votre projet", "Let's talk about your project")}
            </Link>
          </div>
          <div data-tour-cta>
            <a
              href={whatsappLink(getWhatsappMessages(lang).home)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto"
            >
              <Icon name="message" className="h-5 w-5" />
              WhatsApp
            </a>
          </div>
          <div data-tour-cta>
            <Link href="/contact?sujet=recrutement" className="btn-ghost w-full sm:w-auto">
              <Icon name="briefcase" className="h-5 w-5" />
              {t("Proposer une opportunité", "Offer an opportunity")}
            </Link>
          </div>
        </div>

        <p data-tour-fade className="text-sm text-slate-600">
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition hover:text-accent">
            <Icon name="mail" className="h-4 w-4" />
            {EMAIL}
          </a>
          <span className="mx-3 text-slate-400" aria-hidden>
            ·
          </span>
          {t("Dakar, Sénégal", "Dakar, Senegal")}
        </p>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const { lang, t } = await getT();
  const profile = getProfile(lang);
  const projects = getVisibleProjects(lang);

  const stops = [
    { id: "about", label: t("À propos", "About") },
    { id: "skills", label: t("Compétences", "Skills") },
    { id: "projects", label: t("Projets", "Projects") },
    { id: "journey", label: t("Parcours", "Journey") },
    { id: "contact", label: t("Contact", "Contact") },
  ];

  return (
    <HomeTour stops={stops}>
      <Hero lang={lang} t={t} roles={profile.roles} />
      <AboutRoom figures={profile.figures} t={t} />
      <SkillsRoom expertise={profile.expertise} stack={profile.stack} t={t} />
      <ProjectsRoom projects={projects} lang={lang} t={t} />
      <JourneyRoom timeline={profile.timeline} t={t} />
      <ContactRoom lang={lang} t={t} />
    </HomeTour>
  );
}
