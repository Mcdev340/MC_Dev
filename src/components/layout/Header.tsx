import Link from "next/link";
import Image from "next/image";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/processus", label: "Processus" },
  { href: "/faq", label: "FAQ" }
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/95 backdrop-blur-md safe-area-padding">
      <div className="container-page flex h-14 sm:h-16 items-center justify-between gap-2 sm:gap-4 min-w-0">
        <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0">
          <span className="relative h-12 w-12 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/logo1.png"
              alt="MC Dev — M, C, flèche et Dev"
              width={224}
              height={224}
              quality={100}
              unoptimized
              className="h-full w-full object-contain mix-blend-lighten"
              priority
              sizes="56px"
            />
          </span>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-sm sm:text-base font-semibold truncate">
              Moussa Corréa
            </span>
            <span className="text-xs sm:text-sm text-white/50 hidden sm:block truncate">
              Consultant en solutions digitales & performance
            </span>
          </div>
        </Link>

        {/* Menu desktop : affiché à partir de xl pour laisser plus d'espace aux formats tablette / fold */}
        <nav className="hidden xl:flex flex-wrap items-center gap-3 lg:gap-6 text-xs sm:text-sm lg:text-base text-white/70 justify-end">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <Link href="/contact" className="btn-primary text-xs sm:text-sm">
              {CTA_PRIMARY_LABEL}
            </Link>
          </div>
          <MobileMenu navItems={navItems} />
        </div>
      </div>
    </header>
  );
}

