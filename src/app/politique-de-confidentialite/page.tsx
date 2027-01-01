import type { Metadata } from "next";
import { EMAIL } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";
import { Icon } from "@/components/ui/Icon";
import { LEGAL_TEXT_LINK, LegalPage, LegalSection } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata({
    lang,
    path: "/politique-de-confidentialite",
    noindex: true,
    title: t("Politique de confidentialité", "Privacy policy"),
    description: t(
      "Ce que MC Dev fait des informations envoyées par le formulaire de contact : données collectées, durée de conservation et vos droits.",
      "What MC Dev does with the information sent through the contact form: data collected, retention period and your rights.",
    ),
  });
}

export default async function PolitiqueConfidentialitePage() {
  const { lang, t } = await getT();

  const collectedFields = t(
    [
      "nom et prénom",
      "entreprise ou activité",
      "numéro WhatsApp (si vous le donnez)",
      "adresse e-mail (si vous la donnez)",
      "poste proposé et type de contrat (pour une offre d'emploi)",
      "votre message",
    ],
    [
      "full name",
      "company or business",
      "WhatsApp number (if you provide it)",
      "email address (if you provide it)",
      "position and contract type (for a job offer)",
      "your message",
    ],
  );

  return (
    <LegalPage
      lang={lang}
      t={t}
      href="/politique-de-confidentialite"
      title={t("Politique de", "Privacy")}
      accent={t("confidentialité", "policy")}
      lead={t(
        "Ce que je fais des informations que vous m'envoyez, expliqué simplement.",
        "What I do with the information you send me, explained simply.",
      )}
    >
      <LegalSection icon="file-text" title={t("Ce que je collecte", "What I collect")}>
        <p>
          {t(
            "Quand vous remplissez le formulaire de contact, je reçois :",
            "When you fill in the contact form, I receive:",
          )}
        </p>
        <ul className="grid gap-2.5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-100 sm:grid-cols-2 sm:p-5">
          {collectedFields.map((field) => (
            <li key={field} className="flex gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              {field}
            </li>
          ))}
        </ul>
      </LegalSection>

      <LegalSection icon="help-circle" title={t("Pourquoi", "Why")}>
        <p>
          {t(
            "Uniquement pour vous recontacter et préparer votre devis, avec votre accord (la case à cocher du formulaire). Vos informations ne sont ni vendues ni partagées à des fins commerciales.",
            "Only to get back to you and prepare your quote, with your consent (the checkbox on the form). Your information is never sold or shared for commercial purposes.",
          )}
        </p>
      </LegalSection>

      <LegalSection icon="mail" title={t("Comment elles circulent", "How it is transmitted")}>
        <p>
          {t(
            "Le formulaire est transmis par e-mail grâce au service EmailJS. Si vous m'écrivez sur WhatsApp, l'échange passe par WhatsApp.",
            "The form is sent by email through the EmailJS service. If you write to me on WhatsApp, the conversation goes through WhatsApp.",
          )}
        </p>
      </LegalSection>

      <LegalSection icon="eye" title={t("Cookies et mesure des visites", "Cookies and visit tracking")}>
        <p>
          {t(
            "Lorsque des outils de mesure sont activés (Google Analytics, Google Ads, Meta Pixel), ils ne se chargent qu'avec votre accord. Votre choix est gardé 6 mois. Vous pouvez en changer à tout moment avec « Gérer les cookies », en bas de page.",
            "When measurement tools are enabled (Google Analytics, Google Ads, Meta Pixel), they only load with your consent. Your choice is kept for 6 months. You can change it at any time with “Cookie settings”, at the bottom of the page.",
          )}
        </p>
        <p>
          {t(
            "Le site retient aussi, dans votre navigateur, votre langue, le mode clair ou sombre et l'heure de votre dernier message, pour limiter le spam. Ces informations ne servent pas à vous suivre.",
            "The website also remembers, in your browser, your language, light or dark mode and the time of your last message, to limit spam. This information is not used to track you.",
          )}
        </p>
      </LegalSection>

      <LegalSection icon="clock" title={t("Combien de temps", "How long")}>
        <p>
          {t(
            "Vos informations sont conservées le temps de notre échange, puis au plus 3 ans après notre dernier contact, sauf si vous devenez client (elles suivent alors la durée de notre collaboration).",
            "Your information is kept for the duration of our exchange, then for at most 3 years after our last contact, unless you become a client (it then follows the length of our collaboration).",
          )}
        </p>
      </LegalSection>

      <LegalSection icon="check-circle" title={t("Vos droits", "Your rights")}>
        <p>
          {t(
            "Conformément à la loi sénégalaise n° 2008-12 sur la protection des données à caractère personnel, vous pouvez demander à consulter, corriger ou supprimer vos informations à tout moment en écrivant à",
            "In accordance with Senegalese law no. 2008-12 on the protection of personal data, you can ask to view, correct or delete your information at any time by writing to",
          )}{" "}
          <a href={`mailto:${EMAIL}`} className={`${LEGAL_TEXT_LINK} [overflow-wrap:anywhere]`}>
            {EMAIL}
          </a>
          .{" "}
          {t(
            "Vous pouvez aussi saisir la Commission de Protection des Données Personnelles (CDP).",
            "You can also contact the Personal Data Protection Commission (CDP).",
          )}
        </p>
      </LegalSection>
    </LegalPage>
  );
}
