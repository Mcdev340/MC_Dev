"use client";

import { useState } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { EMAIL, getWhatsappMessages, whatsappLink } from "@/lib/constants";
import { getServices } from "@/data/services";
import { useLang } from "@/components/i18n/LangProvider";
import type { Lang } from "@/lib/i18n";

type FormState = "idle" | "submitting" | "success" | "error";

function getOptions(lang: Lang) {
  const en = lang === "en";
  return {
    service: [
      ...getServices(lang).map((s) => s.shortName),
      en ? "I don't know yet" : "Je ne sais pas encore",
    ],
    budget: en
      ? [
          "Under 250,000 FCFA",
          "250,000 to 500,000 FCFA",
          "500,000 to 1,000,000 FCFA",
          "Over 1,000,000 FCFA",
          "To be defined",
        ]
      : [
          "Moins de 250 000 FCFA",
          "250 000 à 500 000 FCFA",
          "500 000 à 1 000 000 FCFA",
          "Plus de 1 000 000 FCFA",
          "À définir",
        ],
    delay: en
      ? ["Urgent", "Within the month", "In 2 to 3 months", "No rush"]
      : ["Urgent", "Dans le mois", "Dans 2 à 3 mois", "Pas pressé"],
  };
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const LABEL_CLASS = "text-sm font-medium text-slate-700";

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function firstNameOf(fullName: string): string {
  return fullName.split(/\s+/)[0] ?? "";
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

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [firstName, setFirstName] = useState("");
  const { lang, t } = useLang();
  const options = getOptions(lang);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = readField(formData, "name");
    const email = readField(formData, "email");

    const templateParams = {
      from_name: name,
      company: readField(formData, "company"),
      whatsapp: readField(formData, "whatsapp"),
      from_email: email,
      reply_to: email,
      project_type: readField(formData, "service"),
      budget: readField(formData, "budget"),
      delay: readField(formData, "delay"),
      message: readField(formData, "message"),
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
      <div className="rounded-2xl bg-success/10 border border-success/30 p-6 text-center space-y-3" role="status">
        <p className="font-display text-xl font-bold text-slate-900">
          {t(`Merci ${firstName} !`, `Thank you ${firstName}!`)}
        </p>
        <p className="text-slate-700">
          {t(
            "Votre demande est bien reçue. Je vous réponds sous 24 h sur WhatsApp.",
            "Your request has been received. I'll reply within 24 h on WhatsApp.",
          )}
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="text-sm font-semibold text-accent hover:underline"
        >
          {t("Envoyer une autre demande", "Send another request")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-tracking="contact-form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="contact-name" className={LABEL_CLASS}>
            {t("Nom et prénom *", "Full name *")}
          </label>
          <input id="contact-name" name="name" type="text" required autoComplete="name" className="contact-input" />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-company" className={LABEL_CLASS}>
            {t("Entreprise ou activité *", "Company or business *")}
          </label>
          <input id="contact-company" name="company" type="text" required autoComplete="organization" className="contact-input" />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-whatsapp" className={LABEL_CLASS}>
            {t("Numéro WhatsApp *", "WhatsApp number *")}
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="77 123 45 67"
            pattern="[0-9+ ]{8,}"
            title={t("Au moins 8 chiffres", "At least 8 digits")}
            className="contact-input"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            {t("E-mail (facultatif)", "Email (optional)")}
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" className="contact-input" />
        </div>
      </div>

      <SelectField
        id="contact-service"
        name="service"
        label={t("Service souhaité", "Service needed")}
        options={options.service}
        required
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField id="contact-budget" name="budget" label={t("Budget estimé", "Estimated budget")} options={options.budget} />
        <SelectField id="contact-delay" name="delay" label={t("Délai souhaité", "Desired timeline")} options={options.delay} />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          {t("Votre message *", "Your message *")}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder={t(
            "Parlez-moi de votre activité et de ce que vous voulez améliorer.",
            "Tell me about your business and what you'd like to improve.",
          )}
          className="contact-textarea"
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-accent"
        />
        {t(
          "J'accepte que MC Dev utilise ces informations pour me recontacter. *",
          "I agree that MC Dev may use this information to contact me. *",
        )}
      </label>

      <button type="submit" className="contact-submit" disabled={state === "submitting"}>
        {state === "submitting" ? t("Envoi en cours…", "Sending…") : t("Envoyer ma demande", "Send my request")}
      </button>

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
