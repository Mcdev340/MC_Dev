import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "À propos – Moussa Kathieuness Corréa, fondateur de MC Dev",
  description:
    "Développeur web et mobile, spécialiste IA et automatisation à Dakar. Mon principe : partir de votre problème concret, pas de la technologie.",
};

const timeline = [
  {
    period: "Aujourd'hui",
    title: "Développeur freelance · ATAABA",
    text: "Conception d'applications métiers sur mesure pour des entreprises : analyse des besoins, développement front-end et back-end, automatisation, intelligence artificielle et tableaux de bord.",
  },
  {
    period: "2025 · 3 mois",
    title: "Stage développeur full-stack · Kanate",
    text: "Participation au développement d'une plateforme éducative avec React et Django : intégration front-end et back-end, conception d'API et de la base de données.",
  },
  {
    period: "Stage en ligne · 2 mois",
    title: "Stage développeur full-stack · ATAABA",
    text: "Développement d'un logiciel comptable avec automatisation et IA : authentification sécurisée, tableaux de bord et graphiques.",
  },
];

const trainings = [
  {
    title: "Certification en Analyse de Performance Digitale",
    school: "ISEPAT de Diamniadio",
    period: "2024 – 2025",
  },
  {
    title: "Attestation en Intelligence Artificielle",
    school: "Sonatel Academy",
    period: "",
  },
];

const skillGroups: { icon: IconName; title: string; skills: string[] }[] = [
  {
    icon: "monitor",
    title: "Web",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Django REST Framework"],
  },
  {
    icon: "smartphone",
    title: "Mobile",
    skills: ["Applications installables (PWA)", "Paiement Wave et Orange Money"],
  },
  {
    icon: "bot",
    title: "IA et automatisation",
    skills: ["Agents IA", "Chatbots WhatsApp", "n8n"],
  },
  {
    icon: "wrench",
    title: "Outils",
    skills: ["Python", "PostgreSQL", "Git", "Vercel"],
  },
];

const technologyCount = skillGroups
  .flatMap((group) => group.skills)
  .filter((skill) => !skill.startsWith("Paiement")).length;

const keyFigures = [
  { value: 10, prefix: "+", label: "projets réalisés" },
  { value: 3, suffix: " ans", label: "d'expérience" },
  { value: technologyCount, label: "technologies maîtrisées" },
];

const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "eye",
    title: "Clarté",
    text: "Un devis lisible, des étapes connues d'avance.",
  },
  {
    icon: "check-circle",
    title: "Fiabilité",
    text: "Je livre ce que je promets, et je reste joignable.",
  },
  {
    icon: "shield",
    title: "Transparence",
    text: "Votre site et vos données vous appartiennent.",
  },
];

export default function AProposPage() {
  return (
    <>
      {/* 1. En-tête */}
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page grid gap-10 md:grid-cols-[1.3fr_1fr] items-center py-12 sm:py-16 md:py-20">
          <div className="space-y-6 order-2 md:order-1">
            <p className="text-sm font-semibold uppercase tracking-wider text-cta-dark">À propos</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight text-slate-900">
              Moussa Kathieuness Corréa
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
              Développeur web et mobile, spécialiste IA et automatisation à Dakar.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="btn-primary">
                {CTA.discuss}
              </Link>
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.home)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {CTA.whatsapp}
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 mx-auto w-full max-w-xs md:max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-card-photo">
              <Image
                src="/profile.png"
                alt="Moussa Kathieuness Corréa"
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 320px, 384px"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. Mon histoire */}
      <section className="section">
        <div className="container-page max-w-3xl space-y-6">
          <Reveal>
            <h2 className="section-title">Mon histoire</h2>
          </Reveal>
          <Reveal className="space-y-5 text-lg text-slate-700 leading-relaxed">
            <p>
              Je m&apos;appelle Moussa, je suis technicien supérieur en analyse de
              performance digitale et je vis à Dakar. Passionné par le code,
              l&apos;intelligence artificielle et les données, je n&apos;ai
              qu&apos;une idée : mettre la technologie au service des
              entreprises d&apos;ici.
            </p>
            <p>
              Aujourd&apos;hui, je conçois des sites, des applications mobiles,
              des automatisations et des outils d&apos;intelligence
              artificielle pour les PME, les commerçants et les entrepreneurs.
              Mon principe : partir de votre problème concret, pas de la
              technologie.
            </p>
            <p>
              Je travaille avec un petit nombre de clients à la fois. C&apos;est
              ce qui me permet de livrer dans les délais et de rester
              disponible après la mise en ligne.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. Chiffres clés */}
      <section className="pb-12 sm:pb-16 md:pb-20" aria-label="Chiffres clés">
        <div className="container-page max-w-4xl">
          <div className="grid gap-4 sm:grid-cols-3">
            {keyFigures.map((figure, i) => (
              <Reveal key={figure.label} delay={i * 100}>
                <div className="card p-6 text-center">
                  <p className="font-display text-4xl font-extrabold text-accent">
                    <CountUp end={figure.value} prefix={figure.prefix} suffix={figure.suffix} />
                  </p>
                  <p className="mt-1 text-slate-600">{figure.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Parcours + 5. Formations */}
      <section className="section bg-white border-y border-slate-200">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <Reveal>
              <h2 className="section-title">Parcours</h2>
            </Reveal>
            <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8">
              {timeline.map((item) => (
                <li key={item.title} className="relative">
                  <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-cta ring-4 ring-white" aria-hidden />
                  <Reveal className="space-y-2">
                    <p className="text-sm font-semibold text-cta-dark">{item.period}</p>
                    <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-8">
            <Reveal>
              <h2 className="section-title">Formations</h2>
            </Reveal>
            <ul className="space-y-4">
              {trainings.map((training) => (
                <li key={training.title}>
                  <Reveal>
                    <div className="flex gap-4 rounded-2xl border border-slate-200 bg-background p-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon name="graduation" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-slate-900">{training.title}</h3>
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

      {/* 6. Compétences */}
      <section className="section">
        <div className="container-page space-y-10">
          <Reveal>
            <h2 className="section-title">Compétences</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 80} className="h-full">
                <div className="card card-hover h-full p-6 space-y-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-white">
                    <Icon name={group.icon} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Mes valeurs */}
      <section className="section bg-white border-y border-slate-200">
        <div className="container-page space-y-10">
          <Reveal>
            <h2 className="section-title">Mes valeurs</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 100} className="h-full">
                <div className="h-full rounded-2xl border border-slate-200 bg-background p-6 sm:p-8 space-y-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/25 text-accent">
                    <Icon name={value.icon} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">{value.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Parlons de votre projet"
        text="Je vous réponds sous 24 h avec une proposition claire, sans engagement."
      >
        <Link href="/contact" className="btn-primary">
          {CTA.discuss}
        </Link>
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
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
