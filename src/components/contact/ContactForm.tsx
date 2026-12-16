"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { services } from "@/data/services";

type FormState = "idle" | "submitting" | "success" | "error";

const serviceOptions = [
  ...services.map((s) => s.shortName),
  "Je ne sais pas encore",
];

const budgetOptions = [
  "Moins de 250 000 FCFA",
  "250 000 à 500 000 FCFA",
  "500 000 à 1 000 000 FCFA",
  "Plus de 1 000 000 FCFA",
  "À définir",
];

const delayOptions = ["Urgent", "Dans le mois", "Dans 2 à 3 mois", "Pas pressé"];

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
          Choisir…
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
      console.error("[Contact] Erreur EmailJS:", err);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl bg-success/10 border border-success/30 p-6 text-center space-y-3" role="status">
        <p className="font-display text-xl font-bold text-slate-900">
          Merci {firstName} !
        </p>
        <p className="text-slate-700">
          Votre demande est bien reçue. Je vous réponds sous 24 h sur WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="text-sm font-semibold text-accent hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" data-tracking="contact-form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="contact-name" className={LABEL_CLASS}>
            Nom et prénom *
          </label>
          <input id="contact-name" name="name" type="text" required autoComplete="name" className="contact-input" />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-company" className={LABEL_CLASS}>
            Entreprise ou activité *
          </label>
          <input id="contact-company" name="company" type="text" required autoComplete="organization" className="contact-input" />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-whatsapp" className={LABEL_CLASS}>
            Numéro WhatsApp *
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
            title="Au moins 8 chiffres"
            className="contact-input"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            E-mail (facultatif)
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" className="contact-input" />
        </div>
      </div>

      <SelectField id="contact-service" name="service" label="Service souhaité" options={serviceOptions} required />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <SelectField id="contact-budget" name="budget" label="Budget estimé" options={budgetOptions} />
        <SelectField id="contact-delay" name="delay" label="Délai souhaité" options={delayOptions} />
      </div>

      <div className="space-y-2">
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          Votre message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Parlez-moi de votre activité et de ce que vous voulez améliorer."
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
        J&apos;accepte que MC Dev utilise ces informations pour me recontacter. *
      </label>

      <button type="submit" className="contact-submit" disabled={state === "submitting"}>
        {state === "submitting" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>

      {state === "error" && (
        <p className="text-sm text-red-600" role="alert">
          L&apos;envoi n&apos;a pas fonctionné. Écrivez-moi directement{" "}
          <a
            href={whatsappLink(WHATSAPP_MESSAGES.contact)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            sur WhatsApp
          </a>{" "}
          ou à{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold underline">
            {EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
