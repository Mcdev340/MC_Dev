import Link from "next/link";
import Image from "next/image";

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
                <li>
                  <Link href="/faq" className="hover:text-white transition">
                    FAQ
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
                Contact
              </p>
              <ul className="space-y-1 text-base">
                <li>
                  <Link href="/contact" className="hover:text-white transition">
                    Lancer mon projet
                  </Link>
                </li>
                <li>Dakar · Sénégal</li>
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

