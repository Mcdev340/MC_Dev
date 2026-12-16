"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import type { NavItem } from "./navigation";

const DESKTOP_BREAKPOINT_PX = 1024;

export function MobileMenu({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);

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

  const close = () => setOpen(false);

  return (
    <>
      {/* Bouton hamburger (caché à partir de lg) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="lg:hidden relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition active:scale-95"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
      >
        <span className="relative flex h-4 w-6 flex-col items-center justify-center">
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-transform duration-300 ease-out ${
              open ? "rotate-45 translate-y-0" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-current transition-transform duration-300 ease-out ${
              open ? "-rotate-45 translate-y-0" : "translate-y-1.5"
            }`}
          />
        </span>
      </button>

      <div
        id="mobile-menu-panel"
        className={`fixed inset-0 z-[100] lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        {/* Fond cliquable */}
        <div
          onClick={close}
          className={`absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        />

        {/* Panneau */}
        <div
          className={`fixed top-0 right-0 h-[100dvh] w-[85%] max-w-sm bg-white border-l border-slate-200 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 pt-[max(0.75rem,env(safe-area-inset-top))]">
            <span className="font-display text-base font-bold text-accent">MC Dev</span>
            <button
              type="button"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
              aria-label="Fermer le menu"
            >
              <span className="text-2xl leading-none">×</span>
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex-1 overflow-y-auto px-5 py-6 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className="py-3 text-lg font-medium text-slate-900 border-b border-slate-100 hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-6 flex flex-col gap-3">
              <Link href="/contact" onClick={close} className="btn-primary">
                Contact
              </Link>
              <a
                href={whatsappLink(WHATSAPP_MESSAGES.home)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="btn-whatsapp"
              >
                {CTA.whatsapp}
              </a>
            </div>
          </nav>

          <div className="px-5 py-4 text-xs text-slate-400 border-t border-slate-200 pb-[max(1rem,env(safe-area-inset-bottom))]">
            © MC Dev · Dakar, Sénégal
          </div>
        </div>
      </div>
    </>
  );
}
