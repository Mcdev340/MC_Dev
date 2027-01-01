import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { KineticText } from "@/components/ui/KineticText";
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
      "Moussa Kathieuness Corréa, développeur full stack, mobile et IA à Dakar : son histoire, sa vision et sa façon de travailler.",
      "Moussa Kathieuness Corréa, full stack, mobile and AI developer in Dakar: the story, the vision and the way of working.",
    ),
  });
}

/* ------------------------------------------------------------------ */

function Hero({ lang, t }: { lang: Lang; t: Translator }) {
  const cta = getCta(lang);
  return (
    <section className="hero-gradient on-dark relative isolate overflow-hidden text-white">

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 md:grid-cols-[1.25fr_.75fr] md:gap-16">
        <div className="order-2 max-w-3xl md:order-1">
          <p className="eyebrow motion-safe:animate-fade-up">{t("À propos", "About")}</p>
          <h1 className="kt-auto mt-4 font-display text-[clamp(2.25rem,1.2rem+4vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            <KineticText text="Moussa Kathieuness" accent="Corréa" />
          </h1>
          <p className="mt-6 text-xl font-semibold text-white motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
            {t("Développeur full stack, mobile et IA à Dakar.", "Full stack, mobile and AI developer in Dakar.")}
          </p>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-blue-100 motion-safe:animate-fade-up motion-safe:[animation-delay:320ms]">
            {t(
              "Je pars des problèmes concrets des entreprises pour construire des outils utiles, rapides et faits pour évoluer.",
              "I start from the real problems businesses face and build tools that are useful, fast and made to grow.",
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row motion-safe:animate-fade-up motion-safe:[animation-delay:420ms]">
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
          <TiltCard className="rounded-2xl" max={7}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src="/profile.png"
                alt="Moussa Kathieuness Corréa"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 240px, 320px"
              />
            </div>
            <p className="tilt-pop absolute -left-4 bottom-6 inline-flex items-center gap-2 rounded-xl bg-[#050a16] px-3.5 py-2 text-sm font-semibold text-white shadow-lift">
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
    <section aria-label={t("Chiffres clés", "Key figures")} className="pt-10 sm:pt-16">
      <div className="container-page">
        <dl className="grid grid-cols-3 gap-2.5 sm:gap-5">
          {figures.map((figure) => (
            <div key={figure.label} className="panel flex flex-col-reverse justify-end px-3 py-4 sm:p-6 lg:p-8">
              <dt className="mt-1 text-sm text-slate-600 sm:text-base">{figure.label}</dt>
              <dd className="font-display whitespace-nowrap text-2xl font-bold tracking-tight text-slate-900 min-[380px]:text-3xl sm:text-6xl">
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
            <KineticText text={t("Le code n'est jamais le point de départ.", "Code is never the starting point.")} />
          </h2>
        </Reveal>

        <Reveal className="space-y-6 text-lg leading-relaxed text-slate-700">
          <p className="font-medium text-slate-900 sm:text-xl">
            {t(
              "Technicien supérieur en Analyse de Performance Digitale et développeur full stack, je travaille là où se rejoignent le code, les données et l'intelligence artificielle.",
              "A Digital Performance Analysis technician and full stack developer, I work where code, data and artificial intelligence meet.",
            )}
          </p>
          <p>
            {t(
              "Une conviction guide chacun de mes choix : une technologie ne vaut que par le problème qu'elle résout.",
              "One conviction guides every choice I make: a technology is only worth the problem it solves.",
            )}
          </p>
          <p>
            {t(
              "J'interviens de l'analyse du besoin à la conception, du développement à l'intégration, jusqu'à la mise en production. Et chaque projet commence par la même question : quel problème cherchons-nous réellement à résoudre ?",
              "I cover every stage from requirements analysis to design, development and integration, through to production. And every project starts with the same question: what problem are we really trying to solve?",
            )}
          </p>
          <blockquote className="rounded-2xl bg-accent/10 p-6 font-display sm:p-8 text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            {t(
              "Comprendre avant de développer. Choisir la bonne technologie. Construire pour durer.",
              "Understand before building. Choose the right technology. Build to last.",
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
          <div className="hero-gradient on-dark relative isolate overflow-hidden rounded-2xl px-6 py-14 text-white sm:px-12 sm:py-20">
            <p className="eyebrow">{t("Ma vision", "My vision")}</p>
            <h2 className="mt-4 max-w-4xl text-balance font-display text-3xl font-bold leading-[1.06] tracking-[-0.025em] sm:text-5xl">
              <KineticText
                text={t("Des outils pensés à Dakar, pour les entreprises", "Tools designed in Dakar, for the companies")}
                accent={t("qui font l'Afrique.", "building Africa.")}
              />
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
              {t(
                "Je veux contribuer à un écosystème où les entreprises africaines tirent pleinement profit du numérique, de la donnée et de l'intelligence artificielle.",
                "I want to contribute to an ecosystem where African businesses get the most out of digital technology, data and artificial intelligence.",
              )}
            </p>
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
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{t("Ma façon de travailler", "How I work")}</p>
          <h2 className="section-title mt-4">
            <KineticText text={t("Trois engagements, tenus sur chaque projet.", "Three commitments, kept on every project.")} />
          </h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 100} className="h-full">
              <article className="panel panel-hover flex h-full flex-col p-6 sm:p-8">
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">{value.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{value.text}</p>
                <p className="mt-auto flex gap-3 pt-6 font-medium leading-relaxed text-slate-900">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  {value.detail}
                </p>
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
  const links: { href: string; eyebrow: string; title: string; text: string }[] = [
    {
      href: "/competences",
      eyebrow: t("Compétences", "Skills"),
      title: t("Ce que je sais construire", "What I can build"),
      text: t(
        "Web full stack, mobile, IA et automatisation : mes domaines et les technologies que j'utilise.",
        "Full stack web, mobile, AI and automation: my areas and the technologies I use.",
      ),
    },
    {
      href: "/parcours",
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
            <Link
              href={link.href}
              className="panel panel-hover group flex h-full items-end justify-between gap-6 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-8"
            >
              <span>
                <span className="eyebrow block">{link.eyebrow}</span>
                <span className="mt-2 block font-display text-2xl font-bold tracking-tight text-slate-900">{link.title}</span>
                <span className="mt-2 block leading-relaxed text-slate-600">{link.text}</span>
              </span>
              <Icon
                name="arrow-right"
                className="h-7 w-7 shrink-0 text-accent transition-transform duration-300 ease-site group-hover:translate-x-1.5"
              />
            </Link>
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
        title={t("Vous connaissez mon histoire. Racontez-moi la vôtre.", "You know my story. Tell me yours.")}
        text={t(
          "Une idée, un problème concret, un outil qui vous ralentit : c'est exactement là que je commence.",
          "An idea, a concrete problem, a tool that slows you down: that is exactly where I start.",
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
