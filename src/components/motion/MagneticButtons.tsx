"use client";

import { useEffect } from "react";

/** Éléments attirés par le pointeur. Ajouter data-magnetic à tout autre élément. */
const SELECTOR = ".btn-primary, .btn-ghost, .btn-ghost-light, .btn-whatsapp, [data-magnetic]";
/** Part du décalage pointeur → bouton, et déplacement maximal (px). */
const PULL = 0.32;
const MAX_SHIFT = 14;
/** Douceur du suivi (0 → immobile, 1 → instantané). */
const FOLLOW = 0.16;

type Shift = { x: number; y: number; tx: number; ty: number };

/**
 * Boutons magnétiques : sous la souris, le bouton glisse vers le pointeur,
 * puis revient en place en douceur quand on le quitte.
 *
 * Un seul écouteur pour tout le site (délégation). Utilise la propriété CSS
 * `translate`, qui s'ajoute au `transform` des boutons (survol) sans le
 * remplacer. Inactif au toucher et si le visiteur a réduit les animations.
 */
export function MagneticButtons() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduce.matches) return;

    const shifts = new Map<HTMLElement, Shift>();
    let current: HTMLElement | null = null;
    let frame = 0;

    const tick = () => {
      shifts.forEach((s, el) => {
        s.x += (s.tx - s.x) * FOLLOW;
        s.y += (s.ty - s.y) * FOLLOW;
        const resting = s.tx === 0 && s.ty === 0 && Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05;
        if (resting) {
          el.style.translate = "";
          shifts.delete(el);
        } else {
          el.style.translate = `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
        }
      });
      frame = shifts.size > 0 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const release = (el: HTMLElement | null) => {
      const s = el && shifts.get(el);
      if (!s) return;
      s.tx = 0;
      s.ty = 0;
      wake();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const el = (event.target as Element | null)?.closest?.<HTMLElement>(SELECTOR) ?? null;
      if (el !== current) {
        release(current);
        current = el;
      }
      if (!el || el.matches(":disabled, [aria-disabled='true']")) return;

      const s = shifts.get(el) ?? { x: 0, y: 0, tx: 0, ty: 0 };
      shifts.set(el, s);
      // Le centre « au repos » : on retire le décalage déjà appliqué
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2 - s.x;
      const cy = rect.top + rect.height / 2 - s.y;
      const clamp = (v: number) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, v));
      s.tx = clamp((event.clientX - cx) * PULL);
      s.ty = clamp((event.clientY - cy) * PULL);
      wake();
    };
    const onLeaveWindow = () => {
      release(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("blur", onLeaveWindow);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
      cancelAnimationFrame(frame);
      shifts.forEach((_, el) => (el.style.translate = ""));
      shifts.clear();
    };
  }, []);

  return null;
}
