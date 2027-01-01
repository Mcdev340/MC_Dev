/**
 * Découpe une phrase en mots. Les espaces insécables sont conservées : en
 * français, « ? », « ! » et « : » restent collés au mot qui les précède.
 */
export function splitWords(text: string): string[] {
  return text.split(/[ \n\t]+/).filter(Boolean);
}

/** Initiales d'un nom, pour une pastille : « Babacar Sane » → « BS ». */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
