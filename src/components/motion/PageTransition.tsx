"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/** Durées du rideau (ms). */
const COVER_MS = 560;
const REVEAL_MS = 640;
/** Temps minimal écran couvert (le logo a le temps d'apparaître). */
const HOLD_MS = 280;
/** Décalage entre les deux calques du rideau. */
const LAYER_GAP_MS = 45;
/** Si la page n'arrive pas, on lève le rideau quand même. */
const SAFETY_MS = 6000;
const EASE_IN = "cubic-bezier(0.7, 0, 0.84, 0)";
const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * Transition entre les pages : un rideau néon monte et couvre l'écran, la
 * page change derrière, puis le rideau continue sa course vers le haut et
 * découvre la nouvelle page.
 *
 * Intercepte les clics sur les liens internes (même site, autre page). Laisse
 * passer : nouvel onglet, touches de modification, ancres de la même page,
 * fichiers, et tout si le visiteur a réduit les animations. Les retours
 * arrière / avant du navigateur ne sont pas animés.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const safety = useRef(0);
  const coveredAt = useRef(0);

  /** Joue une animation sur chaque calque du rideau, attend la fin. */
  const play = (keyframes: Keyframe[], duration: number, easing: string, reversed = false) => {
    const root = rootRef.current;
    if (!root) return Promise.resolve();
    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-curtain]"));
    return Promise.all(
      layers.map((layer, index) => {
        const order = reversed ? layers.length - 1 - index : index;
        return layer.animate(keyframes, { duration, easing, delay: order * LAYER_GAP_MS, fill: "forwards" }).finished;
      }),
    ).then(() => undefined);
  };

  const reveal = () => {
    const root = rootRef.current;
    if (!root || !pending.current) return;
    pending.current = false;
    window.clearTimeout(safety.current);
    const hold = Math.max(0, coveredAt.current + HOLD_MS - performance.now());
    window.setTimeout(() => {
      if (pending.current) return;
      root.classList.remove("is-covering");
      root.classList.add("is-revealing");
      // L'ordre s'inverse : le rideau repart d'abord, la lame de lumière suit son bord
      play([{ clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)" }], REVEAL_MS, EASE_OUT, true).then(() => {
        if (pending.current) return;
        root.classList.remove("is-revealing");
        root.dataset.state = "idle";
      });
    }, hold);
  };

  // Nouvelle page affichée : on lève le rideau après deux images (rendu fait)
  useEffect(() => {
    if (!pending.current) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(reveal);
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (reduce.matches || pending.current) return;

      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || !link.href || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // ancre ou filtre sur la même page
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // fichier (pdf, image…)

      event.preventDefault();
      const href = `${url.pathname}${url.search}${url.hash}`;
      router.prefetch(href);
      cover().then(() => router.push(href));
    };

    const cover = () => {
      const root = rootRef.current;
      if (!root) return Promise.resolve();
      pending.current = true;
      root.dataset.state = "active";
      root.classList.remove("is-revealing");
      root.classList.add("is-covering");
      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(reveal, SAFETY_MS);
      return play([{ clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }], COVER_MS, EASE_IN).then(
        () => void (coveredAt.current = performance.now()),
      );
    };

    // Capture : on passe avant les liens Next (qui ignorent un clic déjà pris)
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(safety.current);
    };
  }, [router]);

  return (
    <div ref={rootRef} className="page-curtain" data-state="idle" aria-hidden>
      <div data-curtain className="page-curtain__layer page-curtain__layer--glow" />
      <div data-curtain className="page-curtain__layer page-curtain__layer--main">
        <div className="page-curtain__mark">
          <span className="page-curtain__logo">MC Dev</span>
          <span className="page-curtain__bar" />
        </div>
      </div>
    </div>
  );
}
