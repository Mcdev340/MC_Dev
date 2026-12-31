import type { CSSProperties } from "react";
import { splitWords } from "@/lib/text";

type KineticTextProps = {
  text: string;
  /** Fin de la phrase, mise en couleur. */
  accent?: string;
  className?: string;
  /** Rang du premier mot, pour enchaîner deux textes. */
  from?: number;
};

/**
 * Titre dont les mots se lèvent l'un après l'autre derrière un masque.
 * Le déclencheur dépend du parent :
 *   .kt-auto → au chargement (hauts de page) ;
 *   Reveal   → à l'entrée dans l'écran ;
 *   HomeTour → au rythme du défilement (GSAP).
 * Hors de ces parents, ou sans animations, le texte est simplement affiché.
 */
export function KineticText({ text, accent, className = "", from = 0 }: KineticTextProps) {
  const words = [
    ...splitWords(text).map((word) => ({ word, tone: "" })),
    ...splitWords(accent ?? "").map((word) => ({ word, tone: "text-accent" })),
  ];

  return (
    <span className={className}>
      {words.map(({ word, tone }, index) => (
        <span key={`${index}-${word}`}>
          {index > 0 && " "}
          <span className="kt">
            <span className={`kt__w ${tone}`} style={{ "--i": from + index } as CSSProperties}>
              {word}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}
