"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { NavItem } from "./navigation";
import { Wordmark } from "./Wordmark";
import { useLang } from "@/components/i18n/LangProvider";

const DESKTOP_BREAKPOINT_PX = 1024;

/** Icône affichée devant chaque lien du menu, selon l'adresse de la page. */
const NAV_ICONS: Record<string, IconName> = {
  "/": "home",
  "/services": "briefcase",
  "/portfolio": "monitor",
  "/tarifs": "wallet",
  "/processus": "check-circle",
  "/a-propos": "user",
  "/faq": "help-circle",
  "/contact": "mail",
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type MenuLinkProps = {
  href: string;
  label: string;
  icon: IconName;
  active?: boolean;
  onClick: () => void;
};

/** Une ligne du menu : icône + libellé, surlignée en orange si c'est la page en cours. */
function MenuLink({ href, label, icon, active = false, onClick }: MenuLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`group flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] transition-colors ${
        active
          ? "bg-cta font-semibold text-cta-ink shadow-lg shadow-cta/25"
          : "font-medium text-blue-100/75 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon
        name={icon}
        className={`h-5 w-5 shrink-0 ${active ? "text-cta-ink" : "text-blue-200/60 group-hover:text-white"}`}
      />
      <span className="flex-1">{label}</span>
    </Link>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <p className="px-3.5 pb-2 pt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
      {children}
    </p>
  );
}

export function MobileMenu({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);
  // Le portail a besoin de document.body : uniquement côté navigateur.
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname() ?? "/";
  const { lang, t } = useLang();

  useEffect(() => setMounted(true), []);

  // Verrouiller le scroll du body quand le menu est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Fermer au resize si on passe en desktop (lg et plus)
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT_PX) setOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Fermer avec la touche Échap
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  // Le menu du site n'a pas de lien « Accueil » (le logo y ramène) :
  // on l'ajoute ici en tête, comme dans un vrai menu latéral.
  const links = [{ href: "/", label: t("Accueil", "Home") }, ...navItems];

  return (
    <>
      {/* Bouton d'ouverture du menu latéral : posé sur le bord gauche de l'écran,
          centré en hauteur (comme sur EasyPoint), caché à partir de lg.
          « 50dvh » et non « 50 % » : l'en-tête (flou d'arrière-plan) sert de
          référence aux éléments « fixed » qu'il contient. */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="lg:hidden fixed left-0 top-[50dvh] -translate-y-1/2 z-40 flex h-11 w-7 items-center justify-center rounded-r-xl border border-l-0 border-accent/15 bg-blue-50 text-accent shadow-sm hover:bg-blue-100 dark:bg-slate-100 dark:hover:bg-slate-200 hover:w-8 transition-all"
        aria-label={open ? t("Fermer le menu", "Close menu") : t("Ouvrir le menu", "Open menu")}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
      >
        <Icon name="panel-left-open" className="h-4 w-4" />
      </button>

      {/* Le panneau est rendu directement dans <body> (portail) : rangé dans
          l'en-tête, son fond cliquable ne couvrait que les 64 px de l'en-tête,
          et un clic à côté du menu ne le fermait pas. */}
      {mounted &&
        createPortal(
          <div
            id="mobile-menu-panel"
            // « invisible » une fois fermé (après l'animation) : les liens cachés
            // ne sont plus atteignables au clavier.
            className={`fixed inset-0 z-[100] lg:hidden transition-[visibility] ${
              open ? "pointer-events-auto visible" : "pointer-events-none invisible delay-300"
            }`}
          >
            {/* Fond cliquable */}
            <div
              onClick={close}
              className={`absolute inset-0 bg-[#0f172a]/60 backdrop-blur-sm transition-opacity duration-300 ${
                open ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden
            />
    
            {/* Panneau latéral bleu nuit, qui arrive par la gauche */}
            <aside
              className={`fixed top-0 left-0 h-[100dvh] w-64 max-w-[80vw] bg-[#0B1A3A] border-r border-white/10 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
                open ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              {/* Haut : logo + bouton pour replier */}
              <div className="flex items-center justify-between px-5 pb-3 pt-[max(1rem,env(safe-area-inset-top))]">
                <Link href="/" onClick={close} aria-label={t("MC Dev – page principale", "MC Dev – home page")}>
                  <Wordmark tone="light" withTagline lang={lang} />
                </Link>
                <button
                  type="button"
                  onClick={close}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-blue-100/80 hover:bg-white/10 hover:text-white transition"
                  aria-label={t("Fermer le menu", "Close menu")}
                >
                  <Icon name="panel-left" className="h-5 w-5" />
                </button>
              </div>
    
              <nav aria-label={t("Menu mobile", "Mobile menu")} className="flex-1 overflow-y-auto px-3 pb-4">
                <SectionTitle>Navigation</SectionTitle>
                <div className="flex flex-col gap-1">
                  {links.map((item) => (
                    <MenuLink
                      key={item.href}
                      href={item.href}
                      label={item.label}
                      icon={NAV_ICONS[item.href] ?? "arrow-right"}
                      active={isActive(pathname, item.href)}
                      onClick={close}
                    />
                  ))}
                </div>

                {/* Bouton Contact juste sous les liens (caché dans l'en-tête sur téléphone) */}
                <Link
                  href="/contact"
                  onClick={close}
                  aria-current={isActive(pathname, "/contact") ? "page" : undefined}
                  className="btn-primary mt-4 w-full shadow-lg shadow-cta/25"
                >
                  <Icon name="mail" className="h-5 w-5" />
                  Contact
                </Link>
              </nav>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
