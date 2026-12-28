import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { TiltCard } from "@/components/ui/TiltCard";
import { getProfile, type Figure, type Value } from "@/data/profile";
import { getT } from "@/lib/i18n-server";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import type { Lang, Translator } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/a-propos",
    title: t(
      "À propos – Moussa Kathieuness Corréa, développeur full stack, mobile & IA",
      "About – Moussa Kathieuness Corréa, full stack, mobile & AI developer",
    ),
    description: t(
      "Développeur full stack, mobile, spécialiste en IA et automatisation à Dakar : histoire, vision et valeurs.",
      "Full stack and mobile developer, AI and automation specialist in Dakar: story, vision and values.",
    ),
  });
}

/* ------------------------------------------------------------------ */

function Hero({ lang, t }: { lang: Lang; t: Translator }) {
  const cta = getCta(lang);
  return (
    <section className="hero-gradient on-dark relative isolate overflow-hidden text-white">
      <div className="bg-grid absolute inset-0 -z-10 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full bg-neon/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-cta/30 blur-3xl" aria-hidden />

      <div className="container-page relative grid items-center gap-12 pb-28 pt-14 sm:pb-32 sm:pt-20 md:grid-cols-[1.25fr_.75fr] md:gap-16">
        <div className="order-2 max-w-3xl text-center md:order-1 md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-50 backdrop-blur motion-safe:animate-fade-up">
            <Icon name="user" className="h-4 w-4 text-neon" />
            {t("À propos", "About")}
          </p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl motion-safe:animate-flip-in motion-safe:[animation-delay:120ms]">
            Moussa Kathieuness <span className="text-gradient">Corréa</span>
          </h1>
          <p className="mt-5 font-display text-lg font-semibold text-blue-50 sm:text-xl motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            {t(
              "Développeur full stack, mobile & spécialiste en IA et automatisation.",
              "Full stack and mobile developer & AI and automation specialist.",
            )}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-blue-100 md:mx-0 motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
            {t(
              "Je transforme les problèmes concrets des entreprises en solutions numériques utiles, performantes et évolutives.",
              "I turn real business problems into useful, reliable and scalable digital solutions.",
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start motion-safe:animate-fade-up motion-safe:[animation-delay:420ms]">
            <Link href="/contact" className="btn-primary">{cta.discuss}</Link>
            <a
              href={whatsappLink(getWhatsappMessages(lang).home)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <Icon name="message" className="h-5 w-5" />
              {cta.whatsapp}
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-xs md:order-2 motion-safe:animate-slide-in-right motion-safe:[animation-delay:200ms]">
          <div aria-hidden className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-cta/50 via-blue-500/20 to-neon/40 blur-2xl motion-safe:animate-glow" />
          <TiltCard className="rounded-[2rem]" max={10}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-100 ring-1 ring-white/20">
              <Image
                src="/profile.png"
                alt="Moussa Kathieuness Corréa"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 240px, 320px"
              />
            </div>
            <p className="tilt-pop absolute -left-5 bottom-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0f2e]/80 px-3.5 py-2 text-sm font-semibold text-white shadow-lift backdrop-blur">
              <Icon name="map-pin" className="h-4 w-4 text-neon" />
              {t("Dakar, Sénégal", "Dakar, Senegal")}
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function Figures({ figures, t }: { figures: Figure[]; t: Translator }) {
  return (
    <section aria-label={t("Chiffres clés", "Key figures")} className="relative z-10 -mt-14">
      <div className="container-page">
        <dl className="glass mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-200 shadow-soft dark:divide-white/10 dark:shadow-lift">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse items-center justify-center px-2 py-5 text-center sm:py-7">
              <dt className="mt-1 text-xs text-slate-600 sm:text-base">{figure.label}</dt>
              <dd className="text-gradient font-display text-2xl font-bold sm:text-4xl">
                <CountUp end={figure.value} prefix={figure.prefix} suffix={figure.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Story({ t }: { t: Translator }) {
  return (
    <section className="section">
      <div className="container-page grid items-start gap-10 md:grid-cols-[.72fr_1.28fr] md:gap-16">
        <Reveal className="md:sticky md:top-28">
          <p className="eyebrow">{t("Mon histoire", "My story")}</p>
          <h2 className="section-title mt-4">
            {t("La technologie doit résoudre des problèmes.", "Technology should solve real problems.")}
          </h2>
          <div className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cta to-neon" />
        </Reveal>

        <Reveal className="space-y-6 text-lg leading-relaxed text-slate-700">
          <p className="font-medium text-slate-900 sm:text-xl">
            {t(
              "Je m'appelle Moussa Kathieuness Corréa. Je suis technicien supérieur en Analyse de Performance Digitale, développeur full stack et passionné par l'intelligence artificielle, les données et l'automatisation.",
              "My name is Moussa Kathieuness Corréa. I'm a Digital Performance Analysis technician, a full stack developer and passionate about artificial intelligence, data and automation.",
            )}
          </p>
          <p>
            {t(
              "Mon parcours est guidé par une conviction : la technologie prend toute sa valeur lorsqu'elle répond à un véritable besoin.",
              "My career is guided by one conviction: technology is truly valuable when it responds to a real need.",
            )}
          </p>
          <p>
            {t(
              "J'interviens de l'analyse du besoin à la conception, du développement à l'intégration, jusqu'à la mise en production. Chaque projet commence par une même question : quel problème cherchons-nous réellement à résoudre ?",
              "I cover every stage from requirements analysis to design, development and integration, through to production. Every project starts with the same question: what problem are we really trying to solve?",
            )}
          </p>
          <blockquote className="glass border-l-4 !border-l-cta p-6 font-semibold text-slate-900">
            {t(
              "Comprendre avant de développer, choisir la technologie adaptée et concevoir des solutions capables d'évoluer.",
              "Understand before developing, choose the right technology and build solutions that can evolve.",
            )}
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

/** Carte « Ma vision » : fond sombre fixe, donc lisible en mode clair comme en sombre. */
function Vision({ t }: { t: Translator }) {
  return (
    <section className="section !pt-0">
      <div className="container-page">
        <Reveal>
          <div className="hero-gradient on-dark relative isolate grid overflow-hidden rounded-[2rem] border border-white/10 text-white md:grid-cols-[1fr_1.4fr]">
            <div className="bg-grid absolute inset-0 -z-10 opacity-60" aria-hidden />
            <div className="relative min-h-56 overflow-hidden p-8 sm:p-10">
              <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full border border-neon/30 motion-safe:animate-spin-slow" aria-hidden />
              <Icon name="globe" className="relative h-16 w-16 text-neon" />
              <p className="absolute bottom-8 left-8 right-8 font-display text-2xl font-bold sm:text-3xl">
                {t("Une technologie utile. Locale. Durable.", "Useful. Local. Sustainable. Technology.")}
              </p>
            </div>
            <div className="p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-neon">{t("Ma vision", "My vision")}</p>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                {t("Construire aujourd'hui les solutions numériques de demain.", "Building tomorrow's digital solutions today.")}
              </h2>
              <p className="mt-5 leading-relaxed text-blue-100">
                {t(
                  "Je souhaite contribuer à un écosystème dans lequel les entreprises africaines peuvent tirer pleinement profit du numérique, de la donnée et de l'intelligence artificielle.",
                  "I want to contribute to an ecosystem where African businesses can fully benefit from digital technology, data and artificial intelligence.",
                )}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Values({ values, t }: { values: Value[]; t: Translator }) {
  return (
    <section className="section">
      <div className="container-page space-y-12">
        <Reveal className="text-center">
          <p className="eyebrow">{t("Mes valeurs", "My values")}</p>
          <h2 className="section-title mt-4">{t("Ma façon de travailler", "How I work")}</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 100} className="h-full">
              <article className="glass neon-border h-full p-6 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-neon/15 text-accent">
                  <Icon name={value.icon} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">{value.title}</h3>
                <p className="mt-3 font-medium leading-relaxed text-slate-700">{value.text}</p>
                <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600 dark:border-white/10">{value.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Liens vers les pages Compétences et Parcours, qui ont chacune leur page. */
function Explore({ t }: { t: Translator }) {
  const links: { href: string; icon: IconName; eyebrow: string; title: string; text: string }[] = [
    {
      href: "/competences",
      icon: "code",
      eyebrow: t("Compétences", "Skills"),
      title: t("Ce que je sais construire", "What I can build"),
      text: t(
        "Web full stack, mobile, IA et automatisation : mes domaines et les technologies que j'utilise.",
        "Full stack web, mobile, AI and automation: my areas and the technologies I use.",
      ),
    },
    {
      href: "/parcours",
      icon: "briefcase",
      eyebrow: t("Parcours", "Journey"),
      title: t("Mes expériences et formations", "My experience and education"),
      text: t(
        "De mes stages à mon poste actuel chez Tounka Express, étape par étape.",
        "From my internships to my current role at Tounka Express, step by step.",
      ),
    },
  ];

  return (
    <section className="section !pt-0">
      <div className="container-page grid gap-6 md:grid-cols-2">
        {links.map((link, index) => (
          <Reveal key={link.href} delay={index * 100} className="h-full">
            <TiltCard className="neon-border h-full rounded-3xl" max={6}>
              <Link
                href={link.href}
                className="glass group flex h-full gap-5 rounded-3xl p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon sm:p-8"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cta to-blue-600 text-white shadow-lift">
                  <Icon name={link.icon} className="h-7 w-7" />
                </span>
                <div>
                  <p className="eyebrow">{link.eyebrow}</p>
                  <h2 className="mt-2 font-display text-xl font-bold text-slate-900">{link.title}</h2>
                  <p className="mt-2 leading-relaxed text-slate-600">{link.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    {t("Découvrir", "Explore")}
                    <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default async function AProposPage() {
  const { lang, t } = await getT();
  const cta = getCta(lang);
  const profile = getProfile(lang);

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("À propos", "About"), path: "/a-propos" }]} />
      <Hero lang={lang} t={t} />
      <Figures figures={profile.figures} t={t} />
      <Story t={t} />
      <Vision t={t} />
      <Values values={profile.values} t={t} />
      <Explore t={t} />

      <CtaBanner
        title={t("Et maintenant, parlons de votre projet.", "Now, let's talk about your project.")}
        text={t(
          "Vous avez une idée ou un problème concret ? Construisons ensemble une solution adaptée.",
          "Do you have an idea or a concrete problem? Let's build the right solution together.",
        )}
      >
        <Link href="/contact" className="btn-primary">{cta.discuss}</Link>
        <a
          href={whatsappLink(getWhatsappMessages(lang).home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {cta.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
