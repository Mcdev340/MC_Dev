"use client";

import { useEffect, useRef, useState } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { EMAIL, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { useLang } from "@/components/i18n/LangProvider";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { Lang, Translator } from "@/lib/i18n";
import { HONEYPOT_FIELD, LAST_SENT_KEY, MAX_LENGTH, checkSpam } from "@/lib/spam";

type FormState = "idle" | "submitting" | "success" | "error" | "cooldown";

/** Motif du message : un projet (client) ou une opportunité (recruteur). */
export type ContactReason = "projet" | "recrutement";

function getOptions(lang: Lang) {
  const en = lang === "en";
  return {
    contract: en
      ? ["Permanent (CDI)", "Fixed-term (CDD)", "Internship", "Freelance / assignment", "Other"]
      : ["CDI", "CDD", "Stage", "Freelance / mission", "Autre"],
  };
}

function getReasons(t: Translator): { id: ContactReason; icon: IconName; label: string }[] {
  return [
    { id: "projet", icon: "code", label: t("Un projet", "A project") },
    { id: "recrutement", icon: "briefcase", label: t("Un recrutement", "A job offer") },
  ];
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const LABEL_CLASS = "text-sm font-medium text-slate-700";

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function readLastSent(): number {
  try {
    return Number(localStorage.getItem(LAST_SENT_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveLastSent() {
  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {
    // Stockage bloqué par le navigateur : pas de délai entre deux messages
  }
}

function firstNameOf(fullName: string): string {
  return fullName.split(/\s+/)[0] ?? "";
}

type TextFieldProps = {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  extra?: React.InputHTMLAttributes<HTMLInputElement>;
};

function TextField({ id, name, label, required, type = "text", autoComplete, placeholder, invalid, describedBy, inputRef, extra }: TextFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
        {required && " *"}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        className={`contact-input ${invalid ? "!border-red-500" : ""}`}
        {...extra}
      />
    </div>
  );
}

type SelectFieldProps = {
  id: string;
  name: string;
  label: string;
  options: string[];
  required?: boolean;
};

function SelectField({ id, name, label, options, required }: SelectFieldProps) {
  const { t } = useLang();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
        {required && " *"}
      </label>
      <select
        id={id}
        name={name}
        required={required}
        defaultValue=""
        className="contact-input appearance-none cursor-pointer"
      >
        <option value="" disabled>
          {t("Choisir…", "Choose…")}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Choix du motif, sous forme de deux gros boutons (boutons radio accessibles). */
function ReasonPicker({ reason, onChange }: { reason: ContactReason; onChange: (reason: ContactReason) => void }) {
  const { t } = useLang();
  return (
    <fieldset>
      <legend className={`${LABEL_CLASS} mb-2`}>{t("Vous me contactez pour…", "You're contacting me about…")}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-background p-1 dark:border-white/10">
        {getReasons(t).map((option) => {
          const active = option.id === reason;
          return (
            <label
              key={option.id}
              className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-1.5 text-sm sm:gap-2 sm:px-3 font-semibold transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-neon ${
                active
                  ? "bg-cta text-cta-ink"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={option.id}
                checked={active}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />
              <Icon name={option.icon} className="h-[18px] w-[18px]" />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

type ContactFormProps = {
  /** Motif choisi à l'ouverture (ex. depuis /contact?sujet=recrutement). */
  initialReason?: ContactReason;
};

export function ContactForm({ initialReason = "projet" }: ContactFormProps) {
  const [state, setState] = useState<FormState>("idle");
  const [reason, setReason] = useState<ContactReason>(initialReason);
  const [firstName, setFirstName] = useState("");
  const [missingContact, setMissingContact] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef(0);
  const { lang, t } = useLang();
  const options = getOptions(lang);
  const recruiting = reason === "recrutement";

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = readField(formData, "name");
    const email = readField(formData, "email");
    const whatsapp = readField(formData, "whatsapp");

    // Il faut au moins un moyen de répondre : e-mail ou WhatsApp.
    if (!email && !whatsapp) {
      setMissingContact(true);
      emailRef.current?.focus();
      return;
    }
    setMissingContact(false);

    const verdict = checkSpam({
      honeypot: readField(formData, HONEYPOT_FIELD),
      startedAt: startedAtRef.current,
      lastSentAt: readLastSent(),
      now: Date.now(),
    });
    if (verdict !== "ok") {
      // On le dit, au lieu de faire semblant d'envoyer : si c'est une vraie
      // personne, elle peut réessayer ou passer par WhatsApp.
      setState(verdict === "cooldown" ? "cooldown" : "error");
      return;
    }

    const jobTitle = readField(formData, "job_title");
    const contract = readField(formData, "contract");
    const message = readField(formData, "message");

    // Le résumé en tête du message arrive même si le modèle EmailJS
    // n'affiche pas encore les nouveaux champs (motif, poste, contrat).
    const summary = recruiting
      ? `[Recrutement] Poste : ${jobTitle || "—"} · Contrat : ${contract || "—"}`
      : "[Projet]";

    const templateParams = {
      from_name: name,
      company: readField(formData, "company"),
      whatsapp,
      from_email: email,
      reply_to: email,
      reason: recruiting ? "Recrutement" : "Projet",
      project_type: recruiting ? `Recrutement : ${jobTitle}` : "Projet",
      job_title: jobTitle,
      contract,
      message: `${summary}\n\n${message}`,
      consent: formData.get("consent") ? "Oui" : "Non",
      language: lang === "en" ? "Anglais" : "Français",
    };

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error(
        "[Contact] EmailJS non configuré : vérifie NEXT_PUBLIC_EMAILJS_* dans .env.local",
      );
      setState("error");
      return;
    }

    setState("submitting");
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      saveLastSent();
      setFirstName(firstNameOf(name));
      setState("success");
      form.reset();
    } catch (err) {
      // EmailJS renvoie un objet { status, text } : on l'affiche en clair
      // (ex. « 400 The service ID not found » si l'identifiant est faux).
      const detail = err instanceof EmailJSResponseStatus ? `${err.status} ${err.text}` : err;
      console.error("[Contact] Erreur EmailJS :", detail);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="space-y-4 rounded-2xl border border-success/30 bg-success/10 p-8 text-center motion-safe:animate-fade-up" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success text-white">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <p className="font-display text-2xl font-bold text-slate-900">
          {t(`Merci ${firstName} !`, `Thank you ${firstName}!`)}
        </p>
        <p className="text-slate-700">
          {t(
            "Votre message est bien reçu. Je vous réponds sous 24\u00a0h, par e-mail ou sur WhatsApp.",
            "Your message has been received. I'll reply within 24 hours, by email or on WhatsApp.",
          )}
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="text-sm font-semibold text-accent hover:underline"
        >
          {t("Envoyer un autre message", "Send another message")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-tracking="contact-form">
      <ReasonPicker reason={reason} onChange={setReason} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField id="contact-name" name="name" label={t("Nom et prénom", "Full name")} required autoComplete="name" extra={{ maxLength: MAX_LENGTH.name }} />
        <TextField
          id="contact-company"
          name="company"
          label={recruiting ? t("Entreprise", "Company") : t("Entreprise ou activité", "Company or business")}
          required={recruiting}
          autoComplete="organization"
          extra={{ maxLength: MAX_LENGTH.company }}
        />
      </div>

      {/* Au moins un des deux : e-mail ou WhatsApp */}
      <div className="space-y-2">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="contact-email"
            name="email"
            type="email"
            label={t("E-mail", "Email")}
            autoComplete="email"
            invalid={missingContact}
            describedBy="contact-reach-hint"
            inputRef={emailRef}
            extra={{ maxLength: MAX_LENGTH.email, onInput: () => setMissingContact(false) }}
          />
          <TextField
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            label={t("Numéro WhatsApp", "WhatsApp number")}
            autoComplete="tel"
            placeholder="77 123 45 67"
            invalid={missingContact}
            describedBy="contact-reach-hint"
            extra={{
              inputMode: "tel",
              maxLength: MAX_LENGTH.whatsapp,
              pattern: "[0-9+ ]{8,}",
              title: t("Au moins 8 chiffres", "At least 8 digits"),
              onInput: () => setMissingContact(false),
            }}
          />
        </div>
        <p
          id="contact-reach-hint"
          role={missingContact ? "alert" : undefined}
          className={`text-sm ${missingContact ? "font-medium text-red-600 dark:text-red-400" : "text-slate-500"}`}
        >
          {missingContact
            ? t("Indiquez un e-mail ou un numéro WhatsApp pour que je puisse vous répondre.", "Please give an email or a WhatsApp number so I can reply.")
            : t("Renseignez au moins l'un des deux.", "Fill in at least one of the two.")}
        </p>
      </div>

      {/* Champs propres au motif choisi */}
      <div key={reason} className="space-y-5 motion-safe:animate-fade-up">
        {recruiting && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField
              id="contact-job"
              name="job_title"
              label={t("Poste proposé", "Position")}
              required
              placeholder={t("Ex. Développeur full stack", "E.g. Full stack developer")}
              extra={{ maxLength: MAX_LENGTH.jobTitle }}
            />
            <SelectField id="contact-contract" name="contract" label={t("Type de contrat", "Contract type")} options={options.contract} />
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="contact-message" className={LABEL_CLASS}>
            {t("Votre message *", "Your message *")}
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            maxLength={MAX_LENGTH.message}
            placeholder={
              recruiting
                ? t(
                    "Présentez le poste, l'équipe et les prochaines étapes.",
                    "Tell me about the role, the team and the next steps.",
                  )
                : t(
                    "Parlez-moi de votre activité et de ce que vous voulez améliorer.",
                    "Tell me about your business and what you'd like to improve.",
                  )
            }
            className="contact-textarea"
          />
        </div>
      </div>

      {/* Champ piège pour les robots : hors de l'écran, du clavier et des lecteurs d'écran */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-extra">{t("Ne remplissez pas ce champ", "Leave this field empty")}</label>
        <input id="contact-extra" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-accent"
        />
        {t(
          "J'accepte que ces informations soient utilisées pour me recontacter. *",
          "I agree that this information may be used to contact me. *",
        )}
      </label>

      <button type="submit" className="contact-submit inline-flex items-center justify-center gap-2" disabled={state === "submitting"}>
        {state === "submitting" ? (
          t("Envoi en cours…", "Sending…")
        ) : (
          <>
            {t("Envoyer mon message", "Send my message")}
            <Icon name="arrow-right" className="h-5 w-5" />
          </>
        )}
      </button>

      {state === "cooldown" && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {t(
            "Vous venez d'envoyer un message. Attendez une minute avant d'en envoyer un autre.",
            "You just sent a message. Please wait a minute before sending another one.",
          )}
        </p>
      )}

      {state === "error" && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {t("L'envoi n'a pas fonctionné. Écrivez-moi directement", "Sending failed. Message me directly")}{" "}
          <a
            href={whatsappLink(getWhatsappMessages(lang).contact)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            {t("sur WhatsApp", "on WhatsApp")}
          </a>{" "}
          {t("ou à", "or at")}{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold underline">
            {EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
