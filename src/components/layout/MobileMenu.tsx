"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CTA_PRIMARY_LABEL } from "@/lib/constants";

type NavItem = { href: string; label: string };

export function MobileMenu({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);

  // Verrouiller le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  // Fermer au resize si on passe en desktop (xl et plus)
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  return (
    <>
      {/* Bouton hamburger animé (mobile + tablette + écrans moyens, caché seulement en xl+) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="xl:hidden relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition active:scale-95"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-controls="mobile-menu-panel"
      >
        <span className="relative flex h-4 w-6 flex-col items-center justify-center">
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-transform duration-300 ease-out ${
              open ? "rotate-45 translate-y-1.5" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-transform duration-300 ease-out ${
              open ? "-rotate-45 -translate-y-1.5" : "translate-y-1.5"
            }`}
          />
        </span>
      </button>

      {/* Backdrop + panneau slide-in */}
      <div
        id="mobile-menu-panel"
        className={`fixed inset-0 z-[100] xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* Backdrop cliquable */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        />

        {/* Panneau principal */}
        <div
          className={`fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-background border-l border-white/10 shadow-2xl flex flex-col transform transition-transform duration-500 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 pt-[env(safe-area-inset-top)]">
            <span className="text-sm font-medium text-white/70">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 transition"
              aria-label="Fermer le menu"
            >
              <span className="text-lg leading-none">×</span>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-6 text-lg text-white">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-medium tracking-tight hover:text-accent-soft transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-4 bg-accent hover:bg-accent-soft text-white font-semibold py-3.5 px-4 rounded-xl text-base shadow-soft transition-colors"
            >
              {CTA_PRIMARY_LABEL}
            </button>
          </nav>

          <div className="px-6 py-4 text-xs text-white/40 border-t border-white/10 pb-[env(safe-area-inset-bottom)]">
            © Moussa Kathieuness Corréa
          </div>
        </div>
      </div>
    </>
  );
}
