"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export type DemoBuilder = (tl: gsap.core.Timeline) => void;

const PAUSE_BETWEEN_LOOPS_S = 0.4;

/**
 * Joue en boucle la petite histoire d'une démo, seulement quand elle est à
 * l'écran. Le dessin rendu par le serveur est l'image finale : c'est elle que
 * voient les visiteurs qui réduisent les animations.
 * `build` doit être une fonction stable, déclarée hors du composant.
 */
export function useDemoTimeline(build: DemoBuilder) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeline = gsap.timeline({ paused: true, repeat: -1, repeatDelay: PAUSE_BETWEEN_LOOPS_S });
    const ctx = gsap.context(() => build(timeline), svg);

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? timeline.play() : timeline.pause()),
      { threshold: 0.25 },
    );
    observer.observe(svg);

    return () => {
      observer.disconnect();
      timeline.kill();
      ctx.revert();
    };
  }, [build]);

  return ref;
}

/** Fait courir un trait lumineux le long d'un tracé (classe d-comet). */
export function comet(tl: gsap.core.Timeline, target: string, at: number, back = false) {
  const [start, end] = back ? [-100, 14] : [14, -100];
  tl.fromTo(
    target,
    { strokeDashoffset: start },
    { strokeDashoffset: end, duration: 0.55, ease: "power1.inOut", immediateRender: false },
    at,
  );
}
