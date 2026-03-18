import Link from "next/link";
import Image from "next/image";
import { LINKEDIN_URL, GITHUB_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 mt-10 sm:mt-16">
      <div className="container-page py-8 sm:py-10 space-y-8 text-sm sm:text-base text-white/60">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 max-w-md min-w-0">
            <div className="flex items-center gap-2">
              <Link href="/" className="shrink-0">
                <span className="relative h-12 w-12 sm:h-14 sm:w-14 block overflow-hidden rounded-full">
                  <Image
                    src="/logo1.png"
                    alt="MC Dev — M, C, flèche et Dev"
                    width={224}
                    height={224}
                    quality={100}
                    unoptimized
                    className="h-full w-full object-contain mix-blend-lighten"
                    sizes="56px"
                  />
                </span>
              </Link>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-base font-semibold text-white">
                  Moussa Kathieuness Corréa
                </span>
                <span className="text-sm text-white/50">
                  Développeur web & Data Analyst
                </span>
              </div>
            </div>
            <p className="text-sm text-white/60">
              Création de sites vitrines, apps web et solutions digitales
              sur mesure pour PME, startups et entrepreneurs.
            </p>
            <p className="text-sm text-white/60">
              Devis gratuit, réponse sous 24-48h.
            </p>
          </div>

          {/* Grille plus souple : 1 col sur mobile, 2 cols sur tablette, 3 cols sur desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
                Navigation
              </p>
              <ul className="space-y-1 text-base">
                <li>
                  <Link href="/" className="hover:text-white transition">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link href="/a-propos" className="hover:text-white transition">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/tarifs" className="hover:text-white transition">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio" className="hover:text-white transition">
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link href="/processus" className="hover:text-white transition">
                    Processus
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
                Services
              </p>
              <ul className="space-y-1 text-base">
                <li>Sites vitrines</li>
                <li>Sites e-commerce</li>
                <li>Applications web</li>
                <li>Automatisation &amp; chatbots</li>
                <li>Data &amp; tableaux de bord</li>
                <li>Affiche &amp; branding</li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
                Contact & Réseaux
              </p>
              <ul className="space-y-2 text-base">
                <li>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub
                  </a>
                </li>
                <li className="pt-2">
                  <Link href="/contact" className="hover:text-white transition inline-block">
                    Lancer mon projet
                  </Link>
                </li>
                <li className="text-white/50 text-sm">Dakar · Sénégal</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-4 text-sm text-white/50 md:flex-row md:items-center">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Moussa Kathieuness Corréa. Tous droits réservés.
          </p>
          <p>
            Freelance structuré, approche d&apos;agence digitale haut de gamme.
          </p>
        </div>
      </div>
    </footer>
  );
}

