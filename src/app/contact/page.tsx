import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  WHATSAPP_MESSAGES,
  WHATSAPP_NUMBER,
  whatsappLink,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact – Parlons de votre projet",
  description:
    "Une question, une idée, un besoin précis ? Écrivez-moi sur WhatsApp ou via le formulaire : réponse sous 24 h, devis sous 48 h, sans engagement.",
};

const nextSteps = [
  "Je lis votre demande",
  "On échange 30 minutes",
  "Vous recevez votre devis",
];

type ContactLine = {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

const contactLines: ContactLine[] = [
  {
    icon: "phone",
    label: "Téléphone",
    value: PHONE_DISPLAY,
    href: `tel:+${WHATSAPP_NUMBER}`,
  },
  { icon: "mail", label: "E-mail", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: "linkedin", label: "LinkedIn", value: "Mon profil", href: LINKEDIN_URL, external: true },
  { icon: "facebook", label: "Facebook", value: "Page MC Dev", href: FACEBOOK_URL, external: true },
  {
    icon: "map-pin",
    label: "Localisation",
    value: "Dakar, Sénégal – rendez-vous en personne ou en visio",
  },
  { icon: "clock", label: "Délai de réponse", value: "Réponse sous 24 h, devis sous 48 h" },
];

export default function ContactPage() {
  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page max-w-4xl py-12 sm:py-16 text-center space-y-5">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Parlons de votre projet
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Une question, une idée, un besoin précis ? Écrivez-moi : je vous
            réponds avec une proposition claire, sans engagement.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container-page">
          <div className="contact-premium">
            {/* Colonne gauche : moyens de contact */}
            <div className="min-w-0 space-y-6">
              <div className="rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 p-6 space-y-4">
                <p className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-slate-900">
                  <Icon name="message" className="h-6 w-6 text-[#128C4A]" />
                  WhatsApp
                  <span className="rounded-full bg-[#25D366] px-2.5 py-0.5 text-xs font-semibold text-white">
                    le plus rapide
                  </span>
                </p>
                <p className="text-slate-700">{PHONE_DISPLAY}</p>
                <a
                  href={whatsappLink(WHATSAPP_MESSAGES.contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  Écrivez-moi sur WhatsApp
                </a>
              </div>

              <ul className="card divide-y divide-slate-100">
                {contactLines.map((line) => (
                  <li key={line.label} className="flex gap-4 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon name={line.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm text-slate-500">{line.label}</p>
                      {line.href ? (
                        <a
                          href={line.href}
                          {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="font-medium text-slate-900 hover:text-accent break-words"
                        >
                          {line.value}
                        </a>
                      ) : (
                        <p className="font-medium text-slate-900">{line.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonne droite : formulaire */}
            <div id="formulaire" className="min-w-0 scroll-mt-24">
              <div className="contact-form-card">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  Décrivez votre projet
                </h2>
                <p className="mt-1 mb-6 text-slate-500">
                  2 minutes suffisent. Les champs marqués * sont obligatoires.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ce qui se passe ensuite */}
      <section className="pb-16 sm:pb-20">
        <div className="container-page max-w-4xl space-y-8">
          <h2 className="section-title text-center">Ce qui se passe ensuite</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {nextSteps.map((step, i) => (
              <li key={step} className="card p-6 text-center space-y-3">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-cta font-display font-bold text-white">
                  {i + 1}
                </span>
                <p className="font-semibold text-slate-900">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
