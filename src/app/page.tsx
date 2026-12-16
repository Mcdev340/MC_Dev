import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { services } from "@/data/services";
import { processSummary } from "@/data/process";
import { testimonials } from "@/data/testimonials";
import { getVisibleProjects } from "@/data/projects";
import { ProjectImage } from "@/components/portfolio/ProjectImage";
import { ProjectBadge } from "@/components/portfolio/ProjectBadge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: {
    absolute: "MC Dev – Votre business mérite d'être vu, trouvé et choisi",
  },
  alternates: { canonical: "/" },
};

const trustItems: { icon: IconName; label: string }[] = [
  { icon: "map-pin", label: "Basé à Dakar" },
  { icon: "file-text", label: "Devis gratuit" },
  { icon: "wallet", label: "Paiement Wave et Orange Money" },
  { icon: "shield", label: "Le site vous appartient à 100 %" },
];

const painPoints: { icon: IconName; text: string }[] = [
  { icon: "search", text: "Vos clients ne vous trouvent pas sur Google." },
  {
    icon: "message",
    text: "Vous répondez aux mêmes questions sur WhatsApp toute la journée.",
  },
  {
    icon: "book",
    text: "Vous gérez tout dans des cahiers et des fichiers Excel.",
  },
];

const FEATURED_PROJECT_COUNT = 3;

export default function HomePage() {
  const featuredProjects = getVisibleProjects().slice(0, FEATURED_PROJECT_COUNT);

  return (
    <>
      {/* 1. Haut de page */}
      <section className="hero-gradient text-white overflow-hidden">
        {/* Texte à gauche (prend toute la place restante), photo à largeur fixe
            à droite : plus de grand vide entre les deux sur ordinateur. */}
        <div className="container-page grid gap-10 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_440px] items-center py-14 sm:py-20 lg:py-24">
          <div className="space-y-6 min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-50 ring-1 ring-white/20 motion-safe:animate-fade-up">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              Sites web · Applications mobiles · IA
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
              Votre business mérite d&apos;être{" "}
              <span className="text-gold">vu, trouvé et choisi.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 leading-relaxed max-w-2xl motion-safe:animate-fade-up motion-safe:[animation-delay:240ms]">
              Sites web, applications mobiles, automatisation et intelligence
              artificielle : j&apos;aide les entreprises, commerçants et
              entrepreneurs du Sénégal à gagner du temps et des clients grâce
              au numérique.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 motion-safe:animate-fade-up motion-safe:[animation-delay:360ms]">
              <Link href="/contact" className="btn-primary group">
                {CTA.discuss}
                <Icon name="arrow-right" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/portfolio" className="btn-ghost-light">
                {CTA.work}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:max-w-none motion-safe:animate-slide-in-right motion-safe:[animation-delay:200ms]">
            {/* Halo lumineux derrière la photo */}
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-gold/40 via-blue-300/30 to-transparent blur-3xl motion-safe:animate-glow"
              aria-hidden
            />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/20 shadow-2xl">
              <Image
                src="/profile.png"
                alt="Moussa Kathieuness Corréa, fondateur de MC Dev"
                fill
                priority
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 384px, 440px"
              />
            </div>
            <div className="absolute -left-3 sm:-left-6 bottom-8 motion-safe:animate-pop-in motion-safe:[animation-delay:800ms]">
              <div className="rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-lift motion-safe:animate-float">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Icon name="clock" className="h-5 w-5 text-success" />
                  Réponse sous 24 h
                </p>
              </div>
            </div>
            <div className="absolute -right-2 sm:-right-4 top-8 motion-safe:animate-pop-in motion-safe:[animation-delay:1000ms]">
              <div className="rounded-2xl bg-white px-4 py-3 text-slate-900 shadow-lift motion-safe:animate-float motion-safe:[animation-delay:-2.5s]">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Icon name="shield" className="h-5 w-5 text-accent" />
                  Tout vous appartient
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bandeau de confiance */}
      <section aria-label="Engagements" className="border-b border-slate-200 bg-white">
        <ul className="container-page grid grid-cols-2 lg:grid-cols-4 gap-4 py-6">
          {trustItems.map((item, i) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-sm sm:text-base font-medium text-slate-800 motion-safe:animate-fade-up"
              style={{ animationDelay: `${500 + i * 100}ms` }}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/20 text-accent">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Vous vous reconnaissez ? */}
      <section className="section">
        <div className="container-page space-y-10">
          <Reveal className="text-center space-y-3">
            <h2 className="section-title">Vous vous reconnaissez ?</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {painPoints.map((pain, i) => (
              <Reveal key={pain.text} delay={i * 100}>
                <div className="card card-hover h-full p-6 sm:p-8 space-y-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cta/10 text-cta">
                    <Icon name={pain.icon} />
                  </span>
                  <p className="text-lg font-semibold text-slate-900 leading-snug">
                    {pain.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="text-center text-lg sm:text-xl font-semibold text-emerald-700">
              Bonne nouvelle : chacun de ces problèmes a une solution simple.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Les 3 services */}
      <section className="section bg-white border-y border-slate-200">
        <div className="container-page space-y-10">
          <Reveal className="space-y-3 text-center">
            <h2 className="section-title">Trois expertises pour faire grandir votre activité</h2>
            <p className="section-lead mx-auto">
              Choisissez un service, ou combinez-les.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 100}>
                <article className="card card-hover h-full p-6 sm:p-8 flex flex-col gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {service.name}
                  </h3>
                  <p className="text-slate-600 leading-relaxed flex-1">{service.summary}</p>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-accent hover:gap-2 transition-all"
                  >
                    En savoir plus
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Réalisations mises en avant */}
      <section className="section">
        <div className="container-page space-y-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="space-y-3">
              <h2 className="section-title">Quelques réalisations</h2>
              <p className="section-lead">
                Des projets concrets, avec le résultat obtenu.
              </p>
            </div>
            <Link href="/portfolio" className="btn-ghost shrink-0">
              {CTA.work}
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.id} delay={i * 100}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="card card-hover group h-full overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <ProjectImage
                      src={project.cover}
                      alt={project.title}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <ProjectBadge badge={project.badge} />
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{project.tagline}</p>
                    {project.results[0] && (
                      <p className="flex gap-2 text-sm font-medium text-slate-800 flex-1">
                        <Icon name="trending-up" className="h-5 w-5 shrink-0 text-success" />
                        {project.results[0]}
                      </p>
                    )}
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Voir le projet
                      <Icon name="arrow-right" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Processus en 4 étapes */}
      <section className="section bg-white border-y border-slate-200">
        <div className="container-page space-y-10">
          <Reveal className="space-y-3 text-center">
            <h2 className="section-title">Comment on travaille ensemble</h2>
            <p className="section-lead mx-auto">
              Vous savez toujours où on en est.
            </p>
          </Reveal>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSummary.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 100} className="h-full">
                  <div className="h-full rounded-2xl border border-slate-200 bg-background p-6 space-y-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cta font-display font-bold text-white">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-900">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="text-center">
            <Link href="/processus" className="inline-flex items-center gap-1 font-semibold text-accent hover:gap-2 transition-all">
              Voir le processus en détail
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Témoignages (vrais clients uniquement) */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container-page space-y-10">
            <Reveal className="text-center space-y-3">
              <h2 className="section-title">Ils m&apos;ont fait confiance</h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((t, i) => (
                <Reveal key={t.author} delay={i * 100}>
                  <figure className="card h-full p-6 sm:p-8 flex flex-col gap-5">
                    <span className="font-display text-5xl leading-none text-gold" aria-hidden>
                      “
                    </span>
                    <blockquote className="text-slate-700 leading-relaxed flex-1">
                      {t.quote}
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 font-display font-bold text-accent">
                        {t.author.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-semibold text-slate-900">{t.author}</span>
                        <span className="block text-sm text-slate-500">
                          {t.role},{" "}
                          {t.companyUrl ? (
                            <a href={t.companyUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                              {t.company}
                            </a>
                          ) : (
                            t.company
                          )}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Appel final */}
      <CtaBanner
        title="Prêt à faire grandir votre activité ?"
        text="Parlez-moi de votre projet. Je vous réponds avec une proposition claire, sans engagement."
      >
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {CTA.whatsapp}
        </a>
        <Link href="/contact#formulaire" className="btn-ghost-light">
          Remplir le formulaire
        </Link>
      </CtaBanner>
    </>
  );
}
