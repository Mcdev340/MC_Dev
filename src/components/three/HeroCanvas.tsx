"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SceneQuality } from "./HeroScene";

// three.js n'est chargé que dans le navigateur, après l'affichage de la page.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Petit écran ou appareil modeste : moins de particules et de détails. */
function pickQuality(): SceneQuality {
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  return smallScreen || fewCores ? "low" : "high";
}

/**
 * Fond 3D du haut de page. Tant que la scène n'est pas prête (ou si le
 * visiteur a choisi « réduire les animations », ou si WebGL manque),
 * un halo néon en CSS la remplace.
 */
export function HeroCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [quality, setQuality] = useState<SceneQuality>("high");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !supportsWebGL()) return;

    setQuality(pickQuality());
    setEnabled(true);

    // Hors de l'écran, la scène arrête de se dessiner (batterie, processeur).
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} aria-hidden>
      {/* Halo de secours, puis fondu vers la vraie scène */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
      >
        <div className="absolute right-[8%] top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#e9d5ff_0%,#a855f7_25%,#4c1d95_55%,transparent_70%)] opacity-70 blur-md max-lg:left-1/2 max-lg:right-auto max-lg:top-[30%] max-lg:h-64 max-lg:w-64 max-lg:-translate-x-1/2 motion-safe:animate-glow" />
        <div className="absolute right-[4%] top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border border-neon/20 max-lg:hidden motion-safe:animate-spin-slow" />
      </div>

      {enabled && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene active={active} quality={quality} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
