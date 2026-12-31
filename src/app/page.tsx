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
import { KineticText } from "@/components/ui/KineticText";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { HeroWords } from "@/components/hero/HeroWords";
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

function Hero({ t, words, trades }: { t: Translator; words: string[]; trades: string[] }) {
  return (
    <section
      data-tour-entry
      className="hero-gradient on-dark relative isolate z-20 flex min-h-[calc(100svh-4rem)] items-center overflow-hidden text-white"
    >
      <HeroCanvas className="absolute inset-0 -z-10" labels={trades} />
      {/* Voile pour garder le texte lisible par-dessus la 3D */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#050a16]/40 to-[#050a16] lg:bg-gradient-to-r lg:from-[#050a16]/85 lg:via-[#050a16]/20 lg:to-transparent"
        aria-hidden
      />

      <div className="container-page relative [perspective:1200px] max-lg:pb-24 max-sm:pb-20 lg:py-16">
        {/* Sur téléphone et tablette, la sphère 3D occupe le haut : le texte commence dessous */}
        <div data-tour-hero className="max-w-2xl max-lg:pt-80 max-sm:pt-[15.5rem]">
          <h1 className="kt-auto">
            <span className="block text-lg font-semibold text-white sm:text-xl motion-safe:animate-fade-up">
              Moussa Kathieuness Corréa
            </span>
            <span className="mt-4 block font-display text-[clamp(2.375rem,1.1rem+5.2vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] lg:text-[clamp(3rem,4.4vw,4.5rem)]">
              <span className="block">
                <KineticText text={t("Je construis", "I build")} />{" "}
              </span>
              <span className="block">
                <HeroWords words={words} />{" "}
              </span>
              <span className="block">
                <KineticText text={t("qui travaillent pour\u00a0vous.", "that work for\u00a0you.")} from={3} />
              </span>
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:380ms]">
            {t(
              "Développeur full stack, mobile et IA à Dakar. De l'étude du besoin à la mise en production, un seul interlocuteur.",
              "Full stack, mobile and AI developer in Dakar. From the first conversation to production, one person to talk to.",
            )}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row motion-safe:animate-fade-up motion-safe:[animation-delay:480ms]">
            <Link href="/portfolio" className="btn-primary group">
              {t("Voir mes projets", "See my projects")}
              <Icon name="arrow-right" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              <Icon name="mail" className="h-5 w-5" />
              {t("Me contacter", "Get in touch")}
            </Link>
          </div>

          <p className="mt-7 flex items-center gap-2.5 text-sm font-medium text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:580ms]">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t("Disponible pour de nouveaux projets", "Available for new projects")}
          </p>
        </div>
      </div>

      {/* Indicateur « faites défiler » */}
      <a
        href="#a-propos"
        data-tour-cue
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-sm font-medium text-blue-100/80 transition hover:text-white lg:flex"
      >
        {t("Entrer dans la visite", "Start the tour")}
        <span className="flex h-9 w-6 justify-center rounded-full border border-white/30 pt-2" aria-hidden>
          <span className="h-2 w-1 rounded-full bg-neon motion-safe:animate-scroll-dot" />
        </span>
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
            <TiltCard className="rounded-2xl" max={7}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 shadow-card-photo">
                <Image
                  src="/profile.png"
                  alt="Moussa Kathieuness Corréa"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 384px, 400px"
                />
              </div>
              <p className="tilt-pop absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-xl bg-[#050a16] px-4 py-2.5 text-sm font-semibold text-white shadow-lift lg:-left-5">
                <Icon name="map-pin" className="h-4 w-4 text-neon" />
                {t("Dakar, Sénégal", "Dakar, Senegal")}
              </p>
            </TiltCard>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-5">
            <p data-tour-text className="eyebrow">{t("À propos", "About me")}</p>
            <h2 data-tour-text className="section-title">
              <KineticText text={t("Comprendre avant de développer.", "Understand before building.")} />
            </h2>
            <p data-tour-text className="section-lead">
              {t(
                "Une bonne application commence par une bonne question : quel problème cherche-t-on vraiment à résoudre ? Technicien supérieur en Analyse de Performance Digitale et développeur full stack, je pose cette question à chaque projet, puis j'en porte la réponse jusqu'à la mise en production.",
                "A good application starts with a good question: what problem are we really trying to solve? As a Digital Performance Analysis technician and full stack developer, I ask it on every project, then carry the answer all the way to production.",
              )}
            </p>
          </div>

          <dl className="grid grid-cols-3 divide-x divide-slate-300 border-y border-slate-300">
            {figures.map((figure, index) => (
              <div key={figure.label} data-tour-figure className={`flex flex-col-reverse justify-end py-5 pr-3 ${index > 0 ? "pl-4 sm:pl-6" : ""}`}>
                <dt className="mt-1 text-sm text-slate-600">{figure.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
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
function SkillsRoom({ expertise, stack, lang, t }: { expertise: Expertise[]; stack: string[]; lang: Lang; t: Translator }) {
  return (
    <section id="visite-competences" data-tour-room="skills" data-tour-enter="wave" className={ROOM_CLASS}>
      <div data-tour-stage className="container-page relative space-y-8 short:space-y-5 [perspective:1400px]">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-4xl space-y-3 short:space-y-1.5">
            <p data-tour-text className="eyebrow">{t("Compétences", "Skills")}</p>
            <h2 data-tour-text className="section-title short:!text-4xl">
              <KineticText text={t("Trois métiers, un\u00a0seul développeur.", "Three crafts, one\u00a0developer.")} />
            </h2>
          </div>
          <div data-tour-fade className="shrink-0">
            <Link href="/competences" className="btn-ghost group">
              {t("Toutes mes compétences", "All my skills")}
              <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ExpertiseCards expertise={expertise} lang={lang} tour />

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
          <div className="max-w-3xl space-y-4 short:space-y-2">
            <p data-tour-text className="eyebrow">{t("Projets", "Projects")}</p>
            <h2 data-tour-text className="section-title">
              <KineticText text={t("D'un vrai besoin à\u00a0un\u00a0site en ligne.", "From a real need to\u00a0a\u00a0live\u00a0site.")} />
            </h2>
            <p data-tour-text className="section-lead short:hidden">
              {t(
                "Le problème de départ, la solution livrée, le résultat obtenu.",
                "The initial problem, the solution delivered, the result achieved.",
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
              <FeaturedProjectCard project={projects[0]} lang={lang} compact />
            </div>
          </div>
        ) : (
          <div data-tour-track-wrap className="tour-track-wrap -mx-4 px-4 pb-2 sm:mx-0 sm:px-0">
            <ul data-tour-track className="flex w-max gap-6 [perspective:1400px]">
              {projects.map((project) => (
                <li key={project.id} data-tour-card className="w-[min(80vw,22rem)] shrink-0 snap-start lg:w-[23rem]">
                  <TiltCard className="h-full rounded-2xl" max={5}>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="panel panel-hover group flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <div className="relative aspect-[16/10] short:aspect-[16/8] overflow-hidden bg-slate-100">
                        <ProjectImage
                          src={project.cover}
                          alt={project.title}
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 1024px) 80vw, 368px"
                        />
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
      <div data-tour-stage className="container-page relative space-y-14 short:space-y-8">
        <div className="max-w-3xl space-y-4">
          <p data-tour-text className="eyebrow">{t("Parcours", "Journey")}</p>
          <h2 data-tour-text className="section-title">
            <KineticText text={t("Formé sur le terrain, par de vrais projets.", "Trained in the field, on real projects.")} />
          </h2>
        </div>

        <div className="relative">
          {/* Ligne du temps : horizontale sur grand écran, verticale sur téléphone */}
          <span
            data-tour-line
            className="absolute left-[7px] top-0 h-full w-px origin-top-left bg-accent/60 lg:left-0 lg:top-[7px] lg:h-px lg:w-full"
            aria-hidden
          />
          <ol className="grid gap-10 pl-8 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-10">
            {timeline.map((item) => (
              <li key={`${item.company}-${item.role}`} data-tour-step className="relative">
                <span className="absolute -left-8 top-1.5 flex h-4 w-4 lg:-top-10 lg:left-0" aria-hidden>
                  {item.current && <span className="absolute h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />}
                  <span
                    className={`relative h-4 w-4 rounded-full border-2 border-accent ring-4 ring-background ${
                      item.current ? "bg-accent" : "bg-background"
                    }`}
                  />
                </span>
                <article>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">{item.company}</h3>
                  <p className="mt-1 font-semibold text-accent">{item.role}</p>
                  {item.period && <p className="mt-1 text-sm font-medium text-slate-500">{item.period}</p>}
                  <p className="mt-4 leading-relaxed text-slate-600">{item.text}</p>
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
      <div data-tour-stage className="container-page relative mx-auto max-w-5xl space-y-8 text-center [perspective:1200px]">
        <p data-tour-text className="eyebrow">{t("Fin de la visite, début du projet", "End of the tour, start of the project")}</p>
        <h2 data-tour-text className="text-balance font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-slate-900 sm:text-6xl lg:text-7xl">
          <KineticText
            text={t("Votre projet commence", "Your project starts")}
            accent={t("par un\u00a0message.", "with a\u00a0message.")}
          />
        </h2>
        <p data-tour-text className="section-lead mx-auto">
          {t(
            "Une idée à lancer, un outil à moderniser ou un poste à pourvoir : écrivez-moi, je vous réponds sous 24 h.",
            "An idea to launch, a tool to modernize or a position to fill: write to me, I'll reply within 24 hours.",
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

        <p data-tour-fade className="flex flex-wrap items-center justify-center gap-x-3 text-sm text-slate-600">
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-[44px] items-center gap-2 transition hover:text-accent">
            <Icon name="mail" className="h-4 w-4" />
            {EMAIL}
          </a>
          <span className="text-slate-400" aria-hidden>
            ·
          </span>
          <span>{t("Dakar, Sénégal", "Dakar, Senegal")}</span>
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
      <Hero t={t} words={profile.heroWords} trades={profile.trades} />
      <AboutRoom figures={profile.figures} t={t} />
      <SkillsRoom expertise={profile.expertise} stack={profile.stack} lang={lang} t={t} />
      <ProjectsRoom projects={projects} lang={lang} t={t} />
      <JourneyRoom timeline={profile.timeline} t={t} />
      <ContactRoom lang={lang} t={t} />
    </HomeTour>
  );
}
