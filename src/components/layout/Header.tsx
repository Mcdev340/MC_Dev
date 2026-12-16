import Link from "next/link";
import Image from "next/image";
import { NAV_ITEMS } from "./navigation";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md safe-area-padding">
      <div className="container-page flex h-16 items-center justify-between gap-3 min-w-0">
        {/* Le logo ramène toujours à la page principale */}
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0 shrink-0"
          aria-label="MC Dev – retour à la page principale"
        >
          <span className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full">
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
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-display text-base font-bold text-accent truncate">
              MC Dev
            </span>
            <span className="text-xs text-slate-500 hidden sm:block truncate">
              Web, mobile &amp; IA à Dakar
            </span>
          </span>
        </Link>

        <nav
          aria-label="Menu principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-[15px] font-medium text-slate-700"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-accent whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex !py-2.5">
            Contact
          </Link>
          <MobileMenu navItems={NAV_ITEMS} />
        </div>
      </div>
    </header>
  );
}
