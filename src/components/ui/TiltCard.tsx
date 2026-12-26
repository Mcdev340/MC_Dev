"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Inclinaison maximale, en degrés. */
  max?: number;
  /** Reflet lumineux qui suit la souris. */
  glare?: boolean;
};

/** Souris précise et animations autorisées : sinon la carte reste à plat. */
function canTilt(): boolean {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Carte qui s'incline en 3D vers la souris, avec un reflet. Un enfant
 * direct portant la classe « tilt-pop » semble sortir de la carte.
 * Le style est modifié directement (sans nouveau rendu React) pour rester fluide.
 */
export function TiltCard({ children, className = "", max = 8, glare = true }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || !canTilt()) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      node.classList.add("is-tilting");
      node.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max * 2}deg) rotateY(${(x - 0.5) * max * 2}deg)`;
      node.style.setProperty("--glare-x", `${x * 100}%`);
      node.style.setProperty("--glare-y", `${y * 100}%`);
    });
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    cancelAnimationFrame(frame.current);
    node.classList.remove("is-tilting");
    node.style.transform = "";
  };

  return (
    <div ref={ref} onPointerMove={handleMove} onPointerLeave={handleLeave} className={`tilt relative ${className}`}>
      {children}
      {glare && <span className="tilt-glare" aria-hidden />}
    </div>
  );
}
