"use client";

import { useEffect, useState } from "react";
import { heroFocus } from "@/components/three/heroFocus";

const INTERVAL_MS = 3200;

/**
 * Mot de l'accroche qui change (web, mobile, IA) : il monte derrière un masque
 * et la police s'élargit. La scène 3D suit le même index (voir heroFocus).
 * Les mots sont empilés dans la même case, et lus en entier par les lecteurs d'écran.
 */
export function HeroWords({ words }: { words: string[] }) {
  const [{ index, previous }, setState] = useState({ index: 0, previous: -1 });

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setState((s) => ({ index: (s.index + 1) % words.length, previous: s.index })),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [words.length]);

  useEffect(() => {
    heroFocus.index = index;
  }, [index]);

  const stateClass = (i: number) => {
    if (i === index) return previous < 0 ? "is-in is-first" : "is-in";
    return i === previous ? "is-out" : "";
  };

  return (
    <span className="hero-words text-neon">
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((word, i) => (
        <span key={word} aria-hidden className={`hero-words__w ${stateClass(i)}`}>
          {word}
        </span>
      ))}
    </span>
  );
}
