"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

type FormState = "idle" | "submitting" | "success" | "error";

const projectTypeOptions = [
  { value: "site-vitrine", label: "Site vitrine" },
  { value: "site-ecommerce", label: "Site e-commerce" },
  { value: "application-web", label: "Application web" },
  { value: "automatisation", label: "Automatisation" },
  { value: "analyse-donnees", label: "Analyse de données" },
  { value: "identite-visuelle", label: "Identité visuelle" },
  { value: "autre", label: "Autre" },
];

const budgetOptions = [
  { value: "moins-300k", label: "Moins de 300 000 FCFA" },
  { value: "300k-600k", label: "300 000 – 600 000 FCFA" },
  { value: "600k-1M", label: "600 000 – 1 000 000 FCFA" },
  { value: "plus-1M", label: "Plus de 1 000 000 FCFA" },
];

const delayOptions = [
  { value: "urgent", label: "Urgent" },
  { value: "1-2-mois", label: "1 à 2 mois" },
  { value: "flexible", label: "Flexible" },
];

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") as string) ?? "";
    const email = (formData.get("email") as string) ?? "";
    const projectType = (formData.get("projectType") as string) ?? "";
    const budget = (formData.get("budget") as string) ?? "";
    const delay = (formData.get("delay") as string) ?? "";
    const message = (formData.get("message") as string) ?? "";

    // Noms de variables à utiliser dans ton template EmailJS (ex. {{from_name}}, {{reply_to}}, {{message}}, etc.)
    const templateParams = {
      from_name: name,
      from_email: email,
      reply_to: email, // souvent requis par EmailJS pour le "Reply-To"
      project_type: projectType,
      budget,
      delay,
      message,
    };

    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        console.error(
          "[Contact] EmailJS non configuré : vérifie NEXT_PUBLIC_EMAILJS_* dans .env.local"
        );
        setState("error");
        return;
      }

      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setState("success");
      form.reset();
    } catch (err) {
      console.error("[Contact] Erreur EmailJS:", err);
      setState("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-live="polite"
      data-tracking="contact-form"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="text-sm font-medium text-white/80"
          >
            Nom / Prénom
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className="contact-input"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="text-sm font-medium text-white/80"
          >
            Email professionnel
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="contact-input"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-projectType"
          className="text-sm font-medium text-white/80"
        >
          Type de projet
        </label>
        <select
          id="contact-projectType"
          name="projectType"
          required
          className="contact-input appearance-none cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            Sélectionner une option
          </option>
          {projectTypeOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-budget"
          className="text-sm font-medium text-white/80"
        >
          Budget estimatif
        </label>
        <select
          id="contact-budget"
          name="budget"
          className="contact-input appearance-none cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            Sélectionner une fourchette
          </option>
          {budgetOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-white/50">
          👉 Pour vous orienter vers la solution la plus adaptée.
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-delay"
          className="text-sm font-medium text-white/80"
        >
          Délai souhaité
        </label>
        <select
          id="contact-delay"
          name="delay"
          className="contact-input appearance-none cursor-pointer"
          defaultValue=""
        >
          <option value="" disabled>
            Sélectionner
          </option>
          {delayOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="text-sm font-medium text-white/80"
        >
          Décrivez votre besoin
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          placeholder="Objectifs, fonctionnalités attendues, contraintes… Plus votre message est précis, plus mon retour le sera."
          className="contact-textarea"
        />
      </div>

      <button
        type="submit"
        className="contact-submit"
        disabled={state === "submitting"}
      >
        {state === "submitting"
          ? "Envoi en cours..."
          : state === "success"
            ? "Demande envoyée ✓"
            : "Lancer mon projet"}
      </button>

      {state === "error" && (
        <p className="text-sm text-red-400">
          Une erreur est survenue. Vous pouvez aussi m&apos;écrire directement
          par email.
        </p>
      )}
    </form>
  );
}
