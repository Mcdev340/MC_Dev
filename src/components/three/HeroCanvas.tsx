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
 * un halo en CSS la remplace.
 */
export function HeroCanvas({ className = "", labels }: { className?: string; labels: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  /** Étiquettes des satellites : la scène 3D les déplace à chaque image. */
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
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
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100 max-lg:opacity-40"}`}
      >
        <div className="absolute right-[8%] top-1/2 h-[22rem] w-[22rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#67e8f9_0%,#0e7490_28%,#06182f_60%,transparent_70%)] opacity-70 blur-md max-lg:-right-32 max-lg:top-[40%] max-md:-bottom-48 max-md:left-1/2 max-md:right-auto max-md:top-auto max-md:h-[30rem] max-md:w-[30rem] max-md:-translate-x-1/2 max-md:translate-y-0 motion-safe:animate-glow" />
      </div>

      {enabled && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene active={active} quality={quality} labels={labelRefs} onReady={() => setReady(true)} />
          {labels.map((label, i) => (
            <span
              key={label}
              ref={(node) => void (labelRefs.current[i] = node)}
              // Cachée sur téléphone et tablette : elle se mélangerait au texte, posé devant la sphère
              className="absolute left-0 top-0 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 [text-shadow:0_1px_8px_#050a16] max-lg:hidden"
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
