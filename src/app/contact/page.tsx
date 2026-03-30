import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

import {
  WHATSAPP_NUMBER,
  EMAIL,
  LINKEDIN_URL,
  GITHUB_URL,
  FACEBOOK_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact – Transformons votre idée en projet",
  description:
    "Contactez Moussa Kathieuness Corréa, développeur web & Data Analyst à Dakar. Devis gratuit pour site vitrine, application web, automatisation ou projet digital. Réponse sous 24-48h."
};

const discussItems = [
  "créer un site professionnel",
  "développer une application web",
  "automatiser vos processus",
  "exploiter vos données"
];

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  const emailSubject = encodeURIComponent("Demande de projet via le site");
  const emailBody = encodeURIComponent(
    "Bonjour Moussa,\n\nJe vous contacte depuis votre site pour échanger à propos de mon projet :\n- Type de projet :\n- Secteur d’activité :\n- Objectifs principaux :\n- Délais souhaités :\n\nMerci d’avance pour votre retour.\n\nCordialement,\n"
  );
  const mailtoLink = `mailto:${EMAIL}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="pt-4 md:pt-6 pb-12 md:pb-16">
      <div className="container-page">
        <div className="contact-premium">
        {/* Colonne gauche : texte + moyens de contact */}
        <div className="min-w-0 space-y-8">
          <header className="space-y-6">
            <div className="mb-6 w-full max-w-[280px] opacity-90 sm:max-w-[320px]">

            </div>
            <h1 className="font-display contact-hero-title text-white tracking-tight">
              Transformons votre idée en un projet concret et performant.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed contact-hero-desc">
              Chaque collaboration commence par une compréhension précise de vos objectifs. Ce premier échange me permet d&apos;analyser votre besoin, de vérifier que je suis le bon partenaire pour votre projet et de vous proposer un cadre clair : périmètre, budget et délais.
            </p>
            <div className="contact-badge">
              👉 Réponse garantie sous 24 à 48h ouvrées.
            </div>
          </header>

          <section aria-labelledby="discutons-title">
            <h2
              id="discutons-title"
              className="font-display text-lg font-semibold text-white mb-4"
            >
              Que vous souhaitiez :
            </h2>
            <ul className="space-y-3">
              {discussItems.map((item) => (
                <li
                  key={item}
                  className="contact-list-item text-base text-white/90"
                >
                  <span className="text-accent-soft shrink-0" aria-hidden>
                    ✅
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-base text-white/75">
              Je vous accompagne avec une approche structurée et orientée résultats.
            </p>
          </section>

          <div className="contact-direct-card" aria-labelledby="direct-title">
            <h2
              id="direct-title"
              className="font-display text-lg font-semibold text-white mb-4"
            >
              Me contacter directement
            </h2>
            <p className="text-base text-white/90 mb-2">
              📩 <strong>Email :</strong>{" "}
              <a
                href={mailtoLink}
                className="text-accent-soft underline-offset-2 hover:underline"
              >
                {EMAIL}
              </a>
            </p>
            <p className="text-base text-white/90 mb-2">
              💬 <strong>WhatsApp :</strong>{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-soft underline-offset-2 hover:underline"
              >
                Discuter sur WhatsApp
              </a>
            </p>
            <p className="text-base text-white/90 mb-2">
              💼 <strong>LinkedIn :</strong>{" "}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-soft underline-offset-2 hover:underline"
              >
                Mon profil professionnel
              </a>
            </p>
            <p className="text-base text-white/90 mb-2">
              📘 <strong>Facebook :</strong>{" "}
              <a
                href={"https://www.facebook.com/profile.php?id=61577506979882"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-soft underline-offset-2 hover:underline"
              >
                Page Facebook — Mcdev | Dakar
              </a>
            </p>
            <p className="text-base text-white/90 mb-2">
              🐙 <strong>GitHub :</strong>{" "}
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-soft underline-offset-2 hover:underline"
              >
                Mes projets & code
              </a>
            </p>
            <p className="text-sm text-white/70 mt-3">
              👉 Idéal pour une première prise de contact rapide.
            </p>
          </div>
        </div>

        {/* Colonne droite : formulaire dans une card premium */}
        <div className="min-w-0">
          <div className="contact-form-card">
            <h2 className="font-display text-xl font-semibold text-white mb-2">
              Formulaire de demande
            </h2>
            <p className="text-sm text-white/60 mb-6">
              Renseignez ces informations pour un retour rapide et pertinent.
            </p>
            <ContactForm />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
