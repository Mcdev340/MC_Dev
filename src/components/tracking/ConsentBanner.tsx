"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLang } from "@/components/i18n/LangProvider";
import { HAS_TRACKERS } from "./trackers";
import { reopenConsent, setConsent, useConsent, useConsentReopened } from "./useConsent";

/** Demande l'accord du visiteur. Refuser est aussi simple qu'accepter. */
export function ConsentBanner() {
  const { t } = useLang();
  const consent = useConsent();
  const reopened = useConsentReopened();
  const panelRef = useRef<HTMLElement>(null);

  // Rouvert depuis le pied de page : on y amène le clavier et le lecteur d'écran
  useEffect(() => {
    if (reopened) panelRef.current?.focus();
  }, [reopened]);

  if (!HAS_TRACKERS || (consent !== "ask" && !reopened)) return null;

  return (
    // bottom-20 sur mobile : laisse le bouton WhatsApp visible en dessous
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby="consent-title"
      className="fixed inset-x-4 bottom-20 z-50 space-y-4 rounded-2xl border border-slate-200 bg-surface p-5 shadow-lift outline-none motion-safe:animate-fade-up sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
    >
      <div className="space-y-2">
        <h2 id="consent-title" className="font-display text-lg font-bold text-slate-900">
          {t("Mesurer les visites ?", "Measure visits?")}
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          {t(
            "Avec votre accord, j'utilise des outils de Google et de Meta pour savoir quelles pages sont vues. Le site marche aussi bien sans.",
            "With your consent, I use Google and Meta tools to see which pages are viewed. The website works just as well without them.",
          )}{" "}
          <Link
            href="/politique-de-confidentialite"
            className="font-medium text-accent underline underline-offset-2 hover:decoration-2"
          >
            {t("En savoir plus", "Learn more")}
          </Link>
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="btn-ghost !px-4" onClick={() => setConsent("denied")}>
          {t("Refuser", "Decline")}
        </button>
        <button type="button" className="btn-ghost !px-4" onClick={() => setConsent("granted")}>
          {t("Accepter", "Accept")}
        </button>
      </div>
    </section>
  );
}

/** Rouvre le bandeau pour changer d'avis (pied de page). */
export function ConsentSettingsButton({ className }: { className?: string }) {
  const { t } = useLang();
  if (!HAS_TRACKERS) return null;
  return (
    <button type="button" className={className} onClick={reopenConsent}>
      {t("Gérer les cookies", "Cookie settings")}
    </button>
  );
}
