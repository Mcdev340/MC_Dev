import Link from "next/link";
import Image from "next/image";
import { getNavItems } from "./navigation";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { getT } from "@/lib/i18n-server";

export async function Header() {
  const { lang, t } = await getT();
  const navItems = getNavItems(lang);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/70 bg-background/75 backdrop-blur-xl safe-area-padding dark:border-white/5">
      <div className="container-page flex h-16 items-center justify-between gap-3 min-w-0">
        {/* Le logo ramène toujours à la page principale */}
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0 shrink-0"
          aria-label={t("MC Dev – retour à la page principale", "MC Dev – back to the home page")}
        >
          <span className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full dark:bg-white">
            <Image
              src="/logo1.png"
              alt="MC Dev"
              width={224}
              height={224}
              quality={100}
              unoptimized
              className="h-full w-full object-contain"
              priority
              sizes="48px"
            />
          </span>
          {/* Sous 360 px, la ligne « Web · Mobile · IA » laisse la place aux boutons */}
          <Wordmark withTagline lang={lang} taglineClassName="max-[359px]:hidden" />
        </Link>

        <nav
          aria-label={t("Menu principal", "Main menu")}
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] font-medium text-slate-700"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap py-1 transition hover:text-accent"
            >
              {item.label}
              {/* Soulignement néon qui s'étire au survol */}
              <span
                className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-cta to-neon transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <LanguageToggle />
          {/* « ! » obligatoire : .btn-primary est déclaré après les utilitaires
              Tailwind, son inline-flex l'emporterait sur « hidden ». */}
          <Link href="/contact" className="btn-primary !hidden sm:!inline-flex !py-2.5">
            Contact
          </Link>
          <MobileMenu navItems={navItems} />
        </div>
      </div>
    </header>
  );
}
