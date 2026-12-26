"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2600;

type RotatingWordsProps = {
  words: string[];
  /** Classes appliquées à chaque mot (ex. « text-gradient »). */
  className?: string;
};

/**
 * Mots qui se remplacent en basculant en 3D (rotation sur l'axe horizontal).
 * Tous les mots sont empilés dans la même case : la largeur ne change pas,
 * le texte autour ne bouge pas. Les lecteurs d'écran lisent la liste entière.
 */
export function RotatingWords({ words, className = "" }: RotatingWordsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [words.length]);

  const previous = (index - 1 + words.length) % words.length;

  return (
    <span className="relative inline-grid align-bottom [perspective:900px]">
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((word, i) => {
        const state =
          i === index
            ? "opacity-100 [transform:rotateX(0deg)]"
            : i === previous
              ? "opacity-0 [transform:rotateX(90deg)_translateY(-30%)]"
              : "opacity-0 [transform:rotateX(-90deg)_translateY(30%)]";
        return (
          <span
            key={word}
            aria-hidden
            className={`col-start-1 row-start-1 origin-[50%_50%_-0.5em] whitespace-nowrap pb-[0.08em] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [backface-visibility:hidden] ${state} ${className}`}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
}
