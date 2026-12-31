/**
 * Découpe une phrase en mots. Les espaces insécables sont conservées : en
 * français, « ? », « ! » et « : » restent collés au mot qui les précède.
 */
export function splitWords(text: string): string[] {
  return text.split(/[ \n\t]+/).filter(Boolean);
}
