"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ProjectImage } from "./ProjectImage";

const FRAME_MS = 3600;

type ProjectReelProps = {
  images: string[];
  alt: string;
  sizes: string;
};

/**
 * Les captures d'un projet se relaient en fondu, avec une barre de progression.
 * Tourne seulement à l'écran. Seules la capture affichée et la suivante sont
 * chargées. Sans animations : la première capture, fixe.
 */
export function ProjectReel({ images, alt, sizes }: ProjectReelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  /** Captures déjà demandées : elles restent en place, prêtes pour le tour suivant. */
  const [loaded, setLoaded] = useState(1);

  useEffect(() => {
    const node = ref.current;
    if (!node || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [images.length]);

  useEffect(() => {
    if (!playing) return;
    setLoaded((n) => Math.max(n, Math.min(images.length, current + 2)));
    const id = window.setTimeout(() => setCurrent((i) => (i + 1) % images.length), FRAME_MS);
    return () => window.clearTimeout(id);
  }, [playing, current, images.length]);

  return (
    <div ref={ref} className="relative aspect-[2/1] overflow-hidden bg-slate-100">
      {images.slice(0, loaded).map((src, i) => (
        <div key={src} className={`reel__frame absolute inset-0 ${i === current ? "is-current" : ""}`}>
          <ProjectImage src={src} alt={i === 0 ? alt : ""} className="object-cover object-top" sizes={sizes} />
        </div>
      ))}
      {images.length > 1 && (
        <div className="absolute inset-x-3 bottom-3 flex gap-1.5 motion-reduce:hidden" aria-hidden>
          {images.map((src, i) => {
            const state = i < current ? "is-done" : i === current && playing ? "is-running" : "";
            return (
              <span key={src} className="h-1 flex-1 overflow-hidden rounded-full bg-[#050a16]/35">
                <span
                  className={`reel__tick block h-full rounded-full bg-neon ${state}`}
                  style={{ "--reel-ms": `${FRAME_MS}ms` } as CSSProperties}
                />
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}
