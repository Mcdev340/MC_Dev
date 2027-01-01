/**
 * Anti-spam du formulaire de contact, côté navigateur. Il arrête les robots
 * simples. Un robot qui appelle EmailJS directement ne passe pas par ici :
 * le captcha et la liste des domaines se règlent dans le compte EmailJS.
 */

/** Champ piège, invisible : seul un robot le remplit. */
export const HONEYPOT_FIELD = "contact_extra";

/** Personne ne remplit le formulaire en moins de 3 secondes. */
export const MIN_FILL_MS = 3_000;

/** Délai entre deux messages envoyés depuis le même navigateur. */
export const SEND_COOLDOWN_MS = 60_000;

export const LAST_SENT_KEY = "contact-last-sent";

/** Longueurs maximales des champs. */
export const MAX_LENGTH = {
  name: 100,
  company: 120,
  email: 254,
  whatsapp: 25,
  jobTitle: 120,
  message: 3000,
} as const;

export type SpamVerdict = "ok" | "bot" | "cooldown";

type Attempt = {
  honeypot: string;
  /** Moment où le formulaire s'est affiché. */
  startedAt: number;
  /** Dernier envoi réussi, 0 s'il n'y en a pas. */
  lastSentAt: number;
  now: number;
};

export function checkSpam({ honeypot, startedAt, lastSentAt, now }: Attempt): SpamVerdict {
  if (honeypot !== "" || now - startedAt < MIN_FILL_MS) return "bot";
  const sinceLast = now - lastSentAt;
  // Une date future (horloge modifiée) ne doit pas bloquer le visiteur
  if (sinceLast >= 0 && sinceLast < SEND_COOLDOWN_MS) return "cooldown";
  return "ok";
}
