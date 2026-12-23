import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon, type IconName } from "@/components/ui/Icon";
import { HeroFacts, PageHero, type HeroFact } from "@/components/ui/PageHero";
import {
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  getWhatsappMessages,
  whatsappLink,
} from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/contact",
    title: t("Contact – Devis gratuit pour votre projet web", "Contact – Free quote for your web project"),
    description: t(
      "Une question, une idée, un besoin précis ? Écrivez-moi sur WhatsApp ou via le formulaire : réponse sous 24 h, devis sous 48 h, sans engagement.",
      "A question, an idea, a specific need? Message me on WhatsApp or through the form: reply within 24 h, quote within 48 h, no commitment.",
    ),
  });
}

type ContactLine = {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export default async function ContactPage() {
  const { lang, t } = await getT();
  const whatsappMessage = getWhatsappMessages(lang).contact;

  const heroFacts: HeroFact[] = [
    { value: "24 h", label: t("pour une première réponse", "for a first reply") },
    { value: "48 h", label: t("pour recevoir votre devis", "to receive your quote") },
    { value: t("Gratuit", "Free"), label: t("le devis, sans engagement", "quote, with no commitment") },
  ];

  const nextSteps = [
    t("Je lis votre demande", "I read your request"),
    t("On échange 30 minutes", "We talk for 30 minutes"),
    t("Vous recevez votre devis", "You receive your quote"),
  ];

  const contactLines: ContactLine[] = [
    {
      icon: "phone",
      label: t("Téléphone", "Phone"),
      value: PHONE_DISPLAY,
      href: `tel:+${WHATSAPP_NUMBER}`,
    },
    { icon: "mail", label: t("E-mail", "Email"), value: EMAIL, href: `mailto:${EMAIL}` },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: t("Mon profil", "My profile"),
      href: LINKEDIN_URL,
      external: true,
    },
    {
      icon: "facebook",
      label: "Facebook",
      value: t("Page MC Dev", "MC Dev page"),
      href: FACEBOOK_URL,
      external: true,
    },
    {
      icon: "map-pin",
      label: t("Localisation", "Location"),
      value: t(
        "Dakar, Sénégal – rendez-vous en personne ou en visio",
        "Dakar, Senegal – meetings in person or by video call",
      ),
    },
    {
      icon: "clock",
      label: t("Délai de réponse", "Response time"),
      value: t("Réponse sous 24 h, devis sous 48 h", "Reply within 24 h, quote within 48 h"),
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd lang={lang} trail={[{ name: "Contact", path: "/contact" }]} />
      <PageHero
        icon="message"
        eyebrow={t("Contact · réponse sous 24 h", "Contact · reply within 24 h")}
        title={t(
          <>
            Parlons de <span className="text-gold">votre projet.</span>
          </>,
          <>
            Let&apos;s talk about <span className="text-gold">your project.</span>
          </>,
        )}
        lead={t(
          "Une question, une idée, un besoin précis ? Écrivez-moi : je vous réponds avec une proposition claire, sans engagement.",
          "A question, an idea, a specific need? Write to me: I'll reply with a clear proposal, with no commitment.",
        )}
      >
        <div className="space-y-8">
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto"
            >
              <Icon name="message" className="h-5 w-5" />
              {t("Écrire sur WhatsApp", "Message on WhatsApp")}
            </a>
            <a href="#formulaire" className="btn-ghost-light w-full sm:w-auto">
              <Icon name="file-text" className="h-5 w-5" />
              {t("Remplir le formulaire", "Fill in the form")}
            </a>
          </div>
          <HeroFacts items={heroFacts} />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <div className="contact-premium">
            {/* Colonne gauche : moyens de contact */}
            <div className="min-w-0 flex flex-col gap-6">
              <div className="rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 p-6 space-y-4">
                <p className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-slate-900">
                  <Icon name="message" className="h-6 w-6 text-[#128C4A] dark:text-[#25D366]" />
                  WhatsApp
                  <span className="rounded-full bg-[#25D366] px-2.5 py-0.5 text-xs font-semibold text-white">
                    {t("le plus rapide", "fastest")}
                  </span>
                </p>
                <p className="text-slate-700">{PHONE_DISPLAY}</p>
                <a
                  href={whatsappLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  {t("Écrivez-moi sur WhatsApp", "Message me on WhatsApp")}
                </a>
              </div>

              <ul className="card flex flex-1 flex-col divide-y divide-slate-100">
                {contactLines.map((line) => (
                  <li key={line.label} className="flex flex-1 items-center gap-4 p-5">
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
            <div id="formulaire" className="min-w-0 scroll-mt-24 flex flex-col">
              <div className="contact-form-card flex-1">
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {t("Décrivez votre projet", "Describe your project")}
                </h2>
                <p className="mt-1 mb-6 text-slate-500">
                  {t(
                    "2 minutes suffisent. Les champs marqués * sont obligatoires.",
                    "It only takes 2 minutes. Fields marked * are required.",
                  )}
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
          <h2 className="section-title text-center">{t("Ce qui se passe ensuite", "What happens next")}</h2>
          <ol className="grid gap-4 sm:grid-cols-3">
            {nextSteps.map((step, i) => (
              <li key={step} className="card p-6 text-center space-y-3">
                <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-cta font-display font-bold text-cta-ink">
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
