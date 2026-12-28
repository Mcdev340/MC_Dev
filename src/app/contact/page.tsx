import type { Metadata } from "next";
import { ContactForm, type ContactReason } from "@/components/contact/ContactForm";
import { DakarTime } from "@/components/contact/DakarTime";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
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
    title: t("Contact – Parlons de votre projet ou d'une opportunité", "Contact – Let's talk about your project or an opportunity"),
    description: t(
      "Un projet web, mobile ou IA, ou une offre d'emploi ? Écrivez-moi sur WhatsApp ou via le formulaire : réponse sous 24 h.",
      "A web, mobile or AI project, or a job offer? Message me on WhatsApp or through the form: reply within 24 hours.",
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

type Props = { searchParams: Promise<{ sujet?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { sujet } = await searchParams;
  // Lien direct vers le mode recruteur : /contact?sujet=recrutement
  const initialReason: ContactReason = sujet === "recrutement" ? "recrutement" : "projet";
  const { lang, t } = await getT();
  const whatsappMessage = getWhatsappMessages(lang).contact;

  const nextSteps = [
    t("Je lis votre message", "I read your message"),
    t("Je vous réponds sous 24 h", "I reply within 24 hours"),
    t("On échange de vive voix", "We talk it through"),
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
      value: t("Réponse sous 24 h, du lundi au samedi", "Reply within 24 hours, Monday to Saturday"),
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
            Parlons de votre projet <span className="text-gradient">ou d&apos;une opportunité.</span>
          </>,
          <>
            Let&apos;s talk about your project <span className="text-gradient">or an opportunity.</span>
          </>,
        )}
        lead={t(
          "Un projet web, mobile ou IA, une offre d'emploi ou une simple question ? Écrivez-moi : je vous réponds sous 24 h.",
          "A web, mobile or AI project, a job offer or just a question? Write to me: I'll reply within 24 hours.",
        )}
      >
        <div className="space-y-8">
          {/* Disponibilité et heure locale */}
          <div className="mx-auto flex max-w-2xl flex-col items-stretch justify-center gap-3 sm:flex-row">
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-left backdrop-blur">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">{t("Disponible", "Available")}</p>
                <p className="text-xs text-blue-100/90">
                  {t("pour des projets et des opportunités", "for projects and opportunities")}
                </p>
              </div>
            </div>
            <DakarTime />
          </div>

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
                  <span className="rounded-full bg-[#25D366] px-2.5 py-0.5 text-xs font-semibold text-[#052e16]">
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
                  {t("Écrivez-moi", "Write to me")}
                </h2>
                <p className="mt-1 mb-6 text-slate-500">
                  {t(
                    "2 minutes suffisent. Les champs marqués * sont obligatoires.",
                    "It only takes 2 minutes. Fields marked * are required.",
                  )}
                </p>
                <ContactForm initialReason={initialReason} />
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
