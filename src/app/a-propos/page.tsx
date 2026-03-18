import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "À propos – Développeur web & Data Analyst freelance à Dakar",
  description:
    "Découvrez le parcours de Moussa Kathieuness Corréa, développeur web & Data Analyst freelance à Dakar. Création de sites vitrines Next.js, applications web sur mesure, automatisation et data pour PME au Sénégal.",
};

export default function AProposPage() {
  return (
    <div className="pt-6 md:pt-8 pb-12 md:pb-16">
      <div className="container-page space-y-12">
        {/* 1. Hero À propos : texte + photo, hauteur égale (Flexbox, responsive) */}
        <header
          className="
            flex flex-col gap-8 md:flex-row md:items-center md:gap-10 lg:gap-12
            md:min-h-0
          "
          aria-label="Présentation"
        >
          {/* Colonne texte (plus large sur desktop) */}
          <div
            className="
              min-w-0 flex-1 flex flex-col gap-6 md:gap-8
              order-2 md:order-1
            "
          >
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white tracking-tight">
              Développeur web &amp; Data Analyst freelance à Dakar, avec une approche orientée résultats.
            </h1>
            <p className="text-lg sm:text-xl text-white/90 font-medium leading-relaxed border-l-4 border-accent pl-5">
              Je conçois des sites web, applications et tableaux de bord data qui améliorent vos performances,
              automatisent vos processus et accélèrent votre croissance.
            </p>
            <p className="text-base text-white/80 leading-relaxed">
              Chaque projet web est pour moi un partenariat : je m&apos;implique pleinement pour concevoir des
              solutions digitales performantes, durables et créatrices de valeur pour votre entreprise.
            </p>
            {/* <p className="text-base text-white/70 leading-relaxed">
              Technicien Supérieur en Analyse de Performance Digital, je suis
              passionné par le codage, l&apos;intelligence artificielle et
              l&apos;analyse de données. Mon objectif : concevoir des solutions
              innovantes, optimiser des algorithmes et interpréter vos données
              pour en tirer des insights pertinents. Rigueur, créativité et
              recherche constante de solutions efficaces sont au cœur de mon
              travail.
            </p> */}
            <p className="text-base text-white/70 leading-relaxed">
              J&apos;intègre des solutions d&apos;automatisation modernes pour
              optimiser les processus et améliorer l&apos;efficacité
              opérationnelle. Cette approche me permet d&apos;aborder vos
              projets comme une mini-agence : méthodique, transparente et
              orientée livrables.
            </p>
          </div>

          {/* Colonne photo (même hauteur que le texte sur desktop, carte moderne) */}
          <div
            className="
              flex-shrink-0 w-full md:w-[20rem] lg:w-[24rem]
              overflow-hidden rounded-2xl
              border border-white/10 bg-primary shadow-card-photo
              aspect-[4/5] md:aspect-auto md:h-full md:min-h-[280px]
              flex flex-col
            "
          >
            <div className="relative w-full flex-1 min-h-[200px] md:min-h-0 flex items-stretch">
              <Image
                src="/profile.png"
                alt="Moussa Kathieuness Corréa, développeur web et Data Analyst"
                width={416}
                height={520}
                className="w-full h-full object-cover object-top"
                sizes="(max-width: 768px) 100vw, 26rem"
                priority
                placeholder="blur"
                blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDE2IiBoZWlnaHQ9IjUyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDE2IiBoZWlnaHQ9IjUyMCIgZmlsbD0iIzEwMTcyYSIvPjwvc3ZnPg=="
              />
            </div>
          </div>
        </header>

        {/* 2. Ce qui me distingue */}
        <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">
            Ce qui me distingue
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 text-base text-white/80 space-y-2 sm:space-y-0">
            <li className="flex items-start gap-3">
              <span className="text-accent-soft mt-0.5">✔</span>
              <span>
                Double compétence : développement web + analyse de données
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-soft mt-0.5">✔</span>
              <span>Approche orientée résultats, pas seulement technique</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-soft mt-0.5">✔</span>
              <span>Vision business de chaque projet</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-soft mt-0.5">✔</span>
              <span>Solutions évolutives et technologies modernes</span>
            </li>
            <li className="flex items-start gap-3 sm:col-span-2">
              <span className="text-accent-soft mt-0.5">✔</span>
              <span>Communication claire et respect des délais</span>
            </li>
          </ul>
        </section>

        {/* 3. Chiffres */}
        <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">
            En quelques chiffres
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-accent-soft">
                +10
              </p>
              <p className="text-sm text-white/70 mt-1">
                projets académiques et professionnels réalisés
              </p>
            </div>
            <div className="card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-accent-soft">
                3 ans
              </p>
              <p className="text-sm text-white/70 mt-1">
                d'expérience professionnelle
              </p>
            </div>
            <div className="card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-accent-soft">
                Full
              </p>
              <p className="text-sm text-white/70 mt-1">
                stack & technologies modernes maîtrisées
              </p>
            </div>
            <div className="card p-5 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-accent-soft">
                100%
              </p>
              <p className="text-sm text-white/70 mt-1">
                méthodologie claire et transparente
              </p>
            </div>
          </div>
        </section>

        {/* 4. Compétences */}
        {/* <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">Compétences</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6 space-y-4">
              <h3 className="text-base font-semibold text-accent-soft">
                Soft skills
              </h3>
              <ul className="space-y-2 text-base text-white/80">
                <li>• Esprit d&apos;équipe</li>
                <li>• Adaptabilité</li>
                <li>• Rigueur</li>
                <li>• Créativité</li>
                <li>• Recherche de solutions efficaces</li>
              </ul>
            </div>
            <div className="card p-6 space-y-4">
              <h3 className="text-base font-semibold text-accent-soft">
                Hard skills
              </h3>
              <ul className="space-y-2 text-base text-white/80">
                <li>• BI Développeur</li>
                <li>• Développeur FullStack (React, Django)</li>
                <li>• Assistant Data Scientist</li>
                <li>• Bonne maîtrise de PostgreSQL</li>
                <li>• Développeur Python / API REST</li>
                <li>• Data Analyst (Excel, SQL)</li>
                <li>• Automatisation et optimisation des processus avec n8n</li>
              </ul>
            </div>
          </div>
        </section> */}

        {/* 5. Expériences professionnelles */}
        <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">
            Expériences professionnelles
          </h2>
          <div className="space-y-6">
            <article className="card p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-base">
                  Développeur FullStack
                </span>
                <span className="text-sm text-white/50">
                  · Kanate · Stage 2025 · 3 mois
                </span>
              </div>
              <p className="text-base text-white/70">
                Développement de solutions web en tant que développeur Backend.
                Participation au développement d&apos;une plateforme éducative :
                intégration front-end et back-end avec React et Django,
                conception d&apos;API avec Django REST Framework, conception
                d&apos;une base de données robuste et professionnelle.
              </p>
              <div className="flex flex-wrap gap-2">
                {["React", "Django", "Django REST Framework", "PostgreSQL"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/70"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </article>
            <article className="card p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-base">
                  Développeur FullStack
                </span>
                <span className="text-sm text-white/50">
                  · ATAABA · Stage en ligne · 2 mois
                </span>
              </div>
              <p className="text-base text-white/70">
                Développement d&apos;un logiciel comptable professionnel
                intégrant automatisation et intelligence artificielle.
                Réalisations : développement du logiciel (Django + React),
                automatisation comptable, authentification sécurisée,
                intégration front/back, UI/UX, tableaux de bord et graphiques.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Django", "React", "Automatisation", "IA", "UI/UX"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/70"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </article>
            <article className="card p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-base">
                  Développeur Freelance
                </span>
                <span className="text-sm text-white/50">· ATAABA</span>
              </div>
              <p className="text-base text-white/70">
                Freelance chez ATAABA, je conçois et développe des applications
                métiers sur mesure pour les entreprises. J’analyse les besoins
                des clients, conçois l’architecture technique, développe les
                fonctionnalités front-end et back-end, et mets en place des
                solutions d’automatisation et d’intelligence artificielle afin
                d’optimiser les processus internes. J’accorde une attention
                particulière à la sécurité, à la performance et à l’expérience
                utilisateur (UI/UX), avec la mise en place de tableaux de bord
                et d’outils de reporting adaptés.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Django", "React", "Automatisation", "IA", "UI/UX"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-sm text-white/70"
                    >
                      {t}
                    </span>
                  ),
                )}
              </div>
            </article>
          </div>
        </section>

        {/* 6. Formations */}
        {/* <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">Formations</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-5 space-y-2">
              <h3 className="text-base font-semibold">
                Certification en Analyse de Performance Digital
              </h3>
              <p className="text-sm text-white/60">
                2024–2025 · ISEPAT de Diamniadio
              </p>
            </div>
            <div className="card p-5 space-y-2">
              <h3 className="text-base font-semibold">
                Attestation en Intelligence Artificielle
              </h3>
              <p className="text-sm text-white/60">Sonatel Academy</p>
            </div>
          </div>
        </section> */}

        {/* Ma méthode de travail (bénéfices client) */}
        {/* <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">
            Ma méthode de travail
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 text-base text-white/80">
            <li className="card p-5 flex items-start gap-3">
              <span className="text-accent-soft font-bold">1.</span>
              <span>
                <strong className="text-white/90">
                  Compréhension profonde de votre besoin
                </strong>{" "}
                — on clarifie objectifs, cible et livrables.
              </span>
            </li>
            <li className="card p-5 flex items-start gap-3">
              <span className="text-accent-soft font-bold">2.</span>
              <span>
                <strong className="text-white/90">
                  Proposition de solutions adaptées
                </strong>{" "}
                — recommandations claires et chiffrées.
              </span>
            </li>
            <li className="card p-5 flex items-start gap-3">
              <span className="text-accent-soft font-bold">3.</span>
              <span>
                <strong className="text-white/90">
                  Développement structuré et transparent
                </strong>{" "}
                — vous restez informé à chaque étape.
              </span>
            </li>
            <li className="card p-5 flex items-start gap-3">
              <span className="text-accent-soft font-bold">4.</span>
              <span>
                <strong className="text-white/90">
                  Livraison dans les délais
                </strong>{" "}
                — engagement sur les dates convenues.
              </span>
            </li>
            <li className="card p-5 flex items-start gap-3 sm:col-span-2">
              <span className="text-accent-soft font-bold">5.</span>
              <span>
                <strong className="text-white/90">
                  Accompagnement après mise en ligne
                </strong>{" "}
                — support pour les ajustements.
              </span>
            </li>
          </ul>
        </section> */}

        {/* Témoignages */}
        <section className="space-y-6">
          <h2 className="font-display text-xl font-semibold">Témoignages</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <blockquote className="card p-6 border-l-4 border-accent">
              <p className="text-base text-white/80 italic leading-relaxed">
                &ldquo;Une collaboration professionnelle et sécurisante. Moussa
                livre des projets de qualité dans les délais convenus. Nous nous
                sentons en totale confiance pour lui confier nos développements.
                Un partenaire fiable sur lequel on peut compter.&rdquo;
              </p>
              <footer className="mt-3 text-sm text-white/50">
                — Babacar Sane, CEO{" "}
                <a
                  href="https://www.optimaia.sn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-soft hover:text-accent transition underline"
                >
                  Optimaia
                </a>
              </footer>
            </blockquote>
            <blockquote className="card p-6 border-l-4 border-accent">
              <p className="text-base text-white/80 italic leading-relaxed">
                &ldquo;Rigueur, transparence et maîtrise technique : Moussa est
                quelqu'un de discipliné, passionné et qui inspire confiance dès
                les premiers échanges. Notre collaboration nous a rassurés sur
                la sécurité et la pérennité de nos solutions. Je le recommande
                sans réserve.&rdquo;
              </p>
              <footer className="mt-3 text-sm text-white/50">
                — Issa Bathily, CEO{" "}
                <a
                  href="https://bigitalis.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-soft hover:text-accent transition underline"
                >
                  Bigitalis
                </a>
              </footer>
            </blockquote>
            <blockquote className="card p-6 border-l-4 border-accent">
              <p className="text-base text-white/80 italic leading-relaxed">
                &ldquo;Moussa a effectué son stage au sein de notre entreprise
                avec sérieux. Il a participé aux activités de développement web
                de nos projets et a fait preuve d&apos;un bon esprit
                d&apos;équipe tout au long de son stage.&rdquo;
              </p>
              <footer className="mt-3 text-sm text-white/50">
                — Amadou Bamba CISS, Directeur Général d&apos;
                {/* <a href="https://vc4a.com/ventures/ataaba-entreprise/?lang=fr" target="_blank" rel="noopener noreferrer" className="text-accent-soft hover:text-accent transition underline">
                  ATAABA Entreprise
                </a> */}
              </footer>
            </blockquote>
          </div>
        </section>

        {/* CTA puissant */}
        <div className="border-2 border-accent/30 rounded-2xl p-8 bg-white/[0.02] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xl font-semibold text-white">
              Parlons de votre projet
            </p>
            <p className="text-base text-white/80">
              Discutons de vos besoins. Obtenez un devis gratuitement.
            </p>
            <p className="text-sm text-white/60">
              Basé à Dakar (Diamniadio), je travaille avec des clients au
              Sénégal et à l&apos;international.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            {CTA_PRIMARY_LABEL}
          </Link>
        </div>
      </div>
    </div>
  );
}
