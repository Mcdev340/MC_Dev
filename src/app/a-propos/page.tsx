import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCta, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getProcessSteps } from "@/data/process";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBanner } from "@/components/ui/CtaBanner";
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
      "Moussa Kathieuness Corréa – Développeur web à Dakar",
      "Moussa Kathieuness Corréa – Web developer in Dakar",
    ),
    description: t(
      "Développeur web et mobile, spécialiste IA et automatisation à Dakar. Mon principe : partir de votre problème concret, pas de la technologie.",
      "Web and mobile developer, AI and automation specialist in Dakar. My principle: start from your real problem, not from the technology.",
    ),
  });
}

type TimelineItem = {
  period: string;
  role: string;
  company: string;
  text: string;
  /** Poste actuel, mis en avant. */
  current?: boolean;
};

type SkillGroup = {
  icon: IconName;
  title: string;
  skills: string[];
  /** Service correspondant sur la page Services. */
  href?: string;
};

/** Tous les contenus de la page, dans la langue demandée. */
function getContent(lang: Lang, t: Translator) {
  const timeline: TimelineItem[] = [
    {
      period: t("Aujourd'hui", "Today"),
      role: t("Développeur freelance", "Freelance developer"),
      company: "ATAABA",
      current: true,
      text: t(
        "Conception d'applications métiers sur mesure pour des entreprises : analyse des besoins, développement front-end et back-end, automatisation, intelligence artificielle et tableaux de bord.",
        "Building custom business applications for companies: needs analysis, front-end and back-end development, automation, artificial intelligence and dashboards.",
      ),
    },
    {
      period: t("2025 · 3 mois", "2025 · 3 months"),
      role: t("Stage développeur full-stack", "Full-stack developer internship"),
      company: "Kanate",
      text: t(
        "Participation au développement d'une plateforme éducative avec React et Django : intégration front-end et back-end, conception d'API et de la base de données.",
        "Helped build an educational platform with React and Django: front-end and back-end integration, API and database design.",
      ),
    },
    {
      period: t("Stage en ligne · 2 mois", "Remote internship · 2 months"),
      role: t("Stage développeur full-stack", "Full-stack developer internship"),
      company: "ATAABA",
      text: t(
        "Développement d'un logiciel comptable avec automatisation et IA : authentification sécurisée, tableaux de bord et graphiques.",
        "Built accounting software with automation and AI: secure authentication, dashboards and charts.",
      ),
    },
  ];

  const trainings = [
    {
      title: t(
        "Certification en Analyse de Performance Digitale",
        "Certificate in Digital Performance Analysis",
      ),
      school: "ISEPAT de Diamniadio",
      period: "2024 – 2025",
    },
    {
      title: t("Attestation en Intelligence Artificielle", "Certificate in Artificial Intelligence"),
      school: "Sonatel Academy",
      period: "",
    },
  ];

  const paymentSkill = t("Paiement Wave et Orange Money", "Wave and Orange Money payments");

  const skillGroups: SkillGroup[] = [
    {
      icon: "monitor",
      title: "Web",
      skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Django REST Framework"],
      href: "/services#web",
    },
    {
      icon: "smartphone",
      title: "Mobile",
      skills: [t("Applications installables (PWA)", "Installable apps (PWA)"), paymentSkill],
      href: "/services#mobile",
    },
    {
      icon: "bot",
      title: t("IA et automatisation", "AI and automation"),
      skills: [t("Agents IA", "AI agents"), t("Chatbots WhatsApp", "WhatsApp chatbots"), "n8n"],
      href: "/services#ia",
    },
    {
      icon: "wrench",
      title: t("Outils", "Tools"),
      skills: ["Python", "PostgreSQL", "Git", "Vercel"],
    },
  ];

  const technologyCount = skillGroups
    .flatMap((group) => group.skills)
    .filter((skill) => skill !== paymentSkill).length;

  const keyFigures = [
    { value: 10, prefix: "+", label: t("projets réalisés", "projects delivered") },
    { value: 3, suffix: t(" ans", " years"), label: t("d'expérience", "of experience") },
    { value: technologyCount, label: t("technologies maîtrisées", "technologies mastered") },
  ];

  const stepCount = getProcessSteps(lang).length;

  const values: { icon: IconName; title: string; text: string; practice: string }[] = [
    {
      icon: "eye",
      title: t("Clarté", "Clarity"),
      text: t("Un devis lisible, des étapes connues d'avance.", "A readable quote, with steps known in advance."),
      practice: t(
        `Devis détaillé et gratuit sous 48 h, puis ${stepCount} étapes que vous validez une à une.`,
        `A detailed, free quote within 48 h, then ${stepCount} steps you approve one by one.`,
      ),
    },
    {
      icon: "check-circle",
      title: t("Fiabilité", "Reliability"),
      text: t("Je livre ce que je promets, et je reste joignable.", "I deliver what I promise, and I stay reachable."),
      practice: t(
        "Un point d'avancement chaque semaine sur WhatsApp, et 30 jours de corrections gratuites après la mise en ligne.",
        "A progress update every week on WhatsApp, and 30 days of free fixes after launch.",
      ),
    },
    {
      icon: "shield",
      title: t("Transparence", "Transparency"),
      text: t("Votre site et vos données vous appartiennent.", "Your website and your data belong to you."),
      practice: t(
        "À la livraison, tout vous est remis : accès, code et nom de domaine.",
        "On delivery, everything is handed over to you: access, code and domain name.",
      ),
    },
  ];

  return { timeline, trainings, skillGroups, technologyCount, keyFigures, values };
}

type Content = ReturnType<typeof getContent>;

/* ------------------------------------------------------------------ */

function HeroPhoto({ t }: { t: Translator }) {
  return (
    <div className="relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-xs md:order-2 md:max-w-sm">
      <div aria-hidden className="absolute -inset-3 rotate-3 rounded-[2rem] bg-white/10 ring-1 ring-white/25" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-slate-100 shadow-card-photo ring-4 ring-white/25">
        <Image
          src="/profile.png"
          alt="Moussa Kathieuness Corréa"
          fill
          priority
          className="object-cover object-top"
          sizes="(max-width: 768px) 320px, 384px"
        />
      </div>
      <p className="absolute -left-3 bottom-6 inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-2 text-sm font-semibold text-slate-900 shadow-lift">
        <Icon name="map-pin" className="h-4 w-4 text-cta-strong" />
        {t("Dakar, Sénégal", "Dakar, Senegal")}
      </p>
      <p className="absolute -right-3 top-6 rounded-full bg-gold px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0f172a] shadow-lift">
        {t("Web · Mobile · IA", "Web · Mobile · AI")}
      </p>
    </div>
  );
}

function AboutHero({ lang, t }: { lang: Lang; t: Translator }) {
  const CTA = getCta(lang);
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl motion-safe:animate-glow" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" aria-hidden />

      <div className="container-page relative grid items-center gap-12 pb-24 pt-12 sm:pb-28 sm:pt-20 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-16">
        <div className="order-2 space-y-6 text-center md:order-1 md:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20">
            <Icon name="user" className="h-4 w-4 text-gold" />
            {t("À propos", "About")}
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Moussa Kathieuness Corréa
          </h1>
          <p className="text-lg font-semibold text-gold sm:text-xl">
            {t(
              "Développeur web et mobile, spécialiste IA et automatisation à Dakar.",
              "Web and mobile developer, AI and automation specialist in Dakar.",
            )}
          </p>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-blue-100 md:mx-0">
            {t(
              "Mon principe : partir de votre problème concret, pas de la technologie.",
              "My principle: start from your real problem, not from the technology.",
            )}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/contact" className="btn-primary">
              {CTA.discuss}
            </Link>
            <a
              href={whatsappLink(getWhatsappMessages(lang).home)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <Icon name="message" className="h-5 w-5" />
              {CTA.whatsapp}
            </a>
          </div>
        </div>
        <HeroPhoto t={t} />
      </div>
    </section>
  );
}

/** Bande de chiffres qui chevauche le bas du hero. */
function KeyFigures({ keyFigures, t }: { keyFigures: Content["keyFigures"]; t: Translator }) {
  return (
    <section aria-label={t("Chiffres clés", "Key figures")} className="relative z-10 -mt-14">
      <div className="container-page">
        <dl className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-surface shadow-soft ring-1 ring-slate-200">
          {keyFigures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse items-center justify-end px-2 py-5 text-center sm:py-7">
              <dt className="mt-1 text-xs text-slate-600 sm:text-base">{figure.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-accent sm:text-4xl">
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
      <div className="container-page">
        <div className="mx-auto max-w-3xl space-y-8">
          <Reveal className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-cta-strong">{t("Mon histoire", "My story")}</p>
            <h2 className="section-title">
              {t(
                "Mettre la technologie au service des entreprises d'ici.",
                "Putting technology to work for local businesses.",
              )}
            </h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-700">
            <p className="font-medium text-slate-900 sm:text-xl">
              {t(
                "Je m'appelle Moussa, je suis technicien supérieur en analyse de performance digitale et je vis à Dakar. Passionné par le code, l'intelligence artificielle et les données, je n'ai qu'une idée : mettre la technologie au service des entreprises d'ici.",
                "My name is Moussa. I'm a digital performance analysis technician and I live in Dakar. Passionate about code, artificial intelligence and data, I have one goal: putting technology to work for local businesses.",
              )}
            </p>
            <p>
              {t(
                "Aujourd'hui, je conçois des sites, des applications mobiles, des automatisations et des outils d'intelligence artificielle pour les PME, les commerçants et les entrepreneurs.",
                "Today, I build websites, mobile apps, automations and artificial intelligence tools for small businesses, shop owners and entrepreneurs.",
              )}
            </p>
            <p className="rounded-r-2xl border-l-4 border-gold bg-surface p-5 shadow-soft">
              {t(
                "Je travaille avec un petit nombre de clients à la fois. C'est ce qui me permet de livrer dans les délais et de rester disponible après la mise en ligne.",
                "I work with a small number of clients at a time. That's what lets me deliver on time and stay available after launch.",
              )}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Values({ values, t }: { values: Content["values"]; t: Translator }) {
  return (
    <section className="section border-y border-slate-200 bg-surface">
      <div className="container-page space-y-10">
        <Reveal className="space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-cta-strong">{t("Mes valeurs", "My values")}</p>
          <h2 className="section-title">{t("Ma façon de travailler", "How I work")}</h2>
          <p className="section-lead mx-auto">
            {t(
              "Trois engagements, et ce qu'ils veulent dire concrètement pour vous.",
              "Three commitments, and what they mean for you in practice.",
            )}
          </p>
        </Reveal>
        <ul className="grid gap-6 md:grid-cols-3">
          {values.map((value, i) => (
            <li key={value.title}>
              <Reveal delay={i * 100} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-background p-6 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/25 text-accent">
                    <Icon name={value.icon} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{value.title}</h3>
                  <p className="font-medium leading-relaxed text-slate-700">{value.text}</p>
                  <div className="mt-auto border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                      {t("En pratique", "In practice")}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{value.practice}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SkillCard({ group, t }: { group: SkillGroup; t: Translator }) {
  return (
    <div className="card card-hover flex h-full flex-col gap-4 p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white dark:bg-blue-600">
        <Icon name={group.icon} />
      </span>
      <h3 className="font-display text-lg font-bold text-slate-900">{group.title}</h3>
      <ul className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li key={skill} className="rounded-lg bg-slate-100 px-3 py-1 text-sm text-slate-700">
            {skill}
          </li>
        ))}
      </ul>
      {group.href && (
        <Link
          href={group.href}
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-accent transition-all hover:gap-2"
        >
          {t("Voir le service", "See the service")}
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

function Skills({
  skillGroups,
  technologyCount,
  t,
}: {
  skillGroups: SkillGroup[];
  technologyCount: number;
  t: Translator;
}) {
  return (
    <section className="section">
      <div className="container-page space-y-10">
        <Reveal className="space-y-3">
          <h2 className="section-title">{t("Compétences", "Skills")}</h2>
          <p className="section-lead">
            {t(
              `Les ${technologyCount} technologies que j'utilise au quotidien pour vos projets.`,
              `The ${technologyCount} technologies I use every day on your projects.`,
            )}
          </p>
        </Reveal>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <li key={group.title}>
              <Reveal delay={i * 80} className="h-full">
                <SkillCard group={group} t={t} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TimelineCard({ item, t }: { item: TimelineItem; t: Translator }) {
  const tone = item.current
    ? "border-accent/25 bg-accent/5"
    : "border-slate-200 bg-background";
  return (
    <article className={`flex h-full flex-col gap-3 rounded-2xl border p-6 ${tone}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-cta-strong">
          <Icon name="clock" className="h-4 w-4" />
          {item.period}
        </p>
        {item.current && (
          <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-400">
            {t("En cours", "Current")}
          </span>
        )}
      </div>
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">{item.role}</h3>
        <p className="font-semibold text-accent">{item.company}</p>
      </div>
      <p className="leading-relaxed text-slate-600">{item.text}</p>
    </article>
  );
}

function Journey({
  timeline,
  trainings,
  t,
}: {
  timeline: TimelineItem[];
  trainings: Content["trainings"];
  t: Translator;
}) {
  return (
    <section className="section border-y border-slate-200 bg-surface">
      <div className="container-page space-y-12">
        <Reveal>
          <h2 className="section-title">{t("Parcours et formations", "Experience and education")}</h2>
        </Reveal>

        <ol className="grid gap-6 lg:grid-cols-3">
          {timeline.map((item, i) => (
            <li key={`${item.period}-${item.company}`}>
              <Reveal delay={i * 100} className="h-full">
                <TimelineCard item={item} t={t} />
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="space-y-5">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900">
            <Icon name="graduation" className="h-6 w-6 text-accent" />
            {t("Formations", "Education")}
          </h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {trainings.map((training) => (
              <li key={training.title}>
                <Reveal className="h-full">
                  <div className="flex h-full gap-4 rounded-2xl border border-slate-200 bg-background p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon name="graduation" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{training.title}</p>
                      <p className="text-sm text-slate-500">
                        {training.school}
                        {training.period && ` · ${training.period}`}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default async function AProposPage() {
  const { lang, t } = await getT();
  const CTA = getCta(lang);
  const content = getContent(lang, t);

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: t("À propos", "About"), path: "/a-propos" }]} />
      <AboutHero lang={lang} t={t} />
      <KeyFigures keyFigures={content.keyFigures} t={t} />
      <Story t={t} />
      <Values values={content.values} t={t} />
      <Skills skillGroups={content.skillGroups} technologyCount={content.technologyCount} t={t} />
      <Journey timeline={content.timeline} trainings={content.trainings} t={t} />

      <CtaBanner
        title={t("Parlons de votre projet", "Let's talk about your project")}
        text={t(
          "Je vous réponds sous 24 h avec une proposition claire, sans engagement.",
          "I'll reply within 24 h with a clear proposal, with no commitment.",
        )}
      >
        <Link href="/contact" className="btn-primary">
          {CTA.discuss}
        </Link>
        <a
          href={whatsappLink(getWhatsappMessages(lang).home)}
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
