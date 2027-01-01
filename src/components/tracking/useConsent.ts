"use client";

import { useSyncExternalStore } from "react";
import {
  CONSENT_KEY,
  cookieDomains,
  parseConsent,
  serializeConsent,
  trackingCookieNames,
  type ConsentChoice,
} from "@/lib/consent";

/** « pending » : pas encore lu (rendu serveur). « ask » : le visiteur doit choisir. */
type ConsentState = ConsentChoice | "ask" | "pending";

const listeners = new Set<() => void>();

/** Dernier choix connu, gardé en mémoire si le navigateur bloque localStorage. */
let current: ConsentState | null = null;
/** Le bandeau a été rouvert depuis le pied de page. */
let reopened = false;

function readStored(): ConsentState {
  try {
    return parseConsent(localStorage.getItem(CONSENT_KEY), Date.now()) ?? "ask";
  } catch {
    return "ask";
  }
}

function getConsent(): ConsentState {
  current ??= readStored();
  return current;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Choix fait dans un autre onglet
  const onStorage = (event: StorageEvent) => {
    if (event.key !== CONSENT_KEY) return;
    const wasGranted = current === "granted";
    current = readStored();
    if (wasGranted && current !== "granted") window.location.reload();
    else notify();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function deleteTrackingCookies() {
  for (const name of trackingCookieNames(document.cookie)) {
    const expired = `${name}=; path=/; max-age=0`;
    document.cookie = expired;
    for (const domain of cookieDomains(window.location.hostname)) {
      document.cookie = `${expired}; domain=.${domain}`;
    }
  }
}

export function setConsent(choice: ConsentChoice) {
  const withdrawn = current === "granted" && choice === "denied";
  current = choice;
  reopened = false;
  let saved = true;
  try {
    localStorage.setItem(CONSENT_KEY, serializeConsent(choice, Date.now()));
  } catch {
    saved = false; // Le choix vaut alors pour cette visite seulement
  }
  if (choice === "denied") deleteTrackingCookies();
  notify();
  // Un script déjà chargé ne se retire pas : on recharge la page sans lui
  if (withdrawn && saved) window.location.reload();
}

export function reopenConsent() {
  reopened = true;
  notify();
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, getConsent, () => "pending");
}

export function useConsentReopened(): boolean {
  return useSyncExternalStore(subscribe, () => reopened, () => false);
}
