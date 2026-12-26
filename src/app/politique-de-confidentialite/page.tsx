import type { Metadata } from "next";
import { EMAIL } from "@/lib/constants";
import { getT } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t("Politique de confidentialité", "Privacy policy"),
    robots: { index: false, follow: true },
  };
}

export default async function PolitiqueConfidentialitePage() {
  const { t } = await getT();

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
    <article className="container-page max-w-3xl py-12 sm:py-16 space-y-8 text-slate-700 leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        {t("Politique de confidentialité", "Privacy policy")}
      </h1>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Ce que je collecte", "What I collect")}
        </h2>
        <p>
          {t(
            "Quand vous remplissez le formulaire de contact, je reçois :",
            "When you fill in the contact form, I receive:",
          )}
        </p>
        <ul className="list-disc pl-6 space-y-1">
          {collectedFields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">{t("Pourquoi", "Why")}</h2>
        <p>
          {t(
            "Uniquement pour vous recontacter et préparer votre devis, avec votre accord (la case à cocher du formulaire). Vos informations ne sont ni vendues ni partagées à des fins commerciales.",
            "Only to get back to you and prepare your quote, with your consent (the checkbox on the form). Your information is never sold or shared for commercial purposes.",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Comment elles circulent", "How it is transmitted")}
        </h2>
        <p>
          {t(
            "Le formulaire est transmis par e-mail grâce au service EmailJS. Si vous m'écrivez sur WhatsApp, l'échange passe par WhatsApp. Le site peut aussi mesurer les visites de façon statistique (Google Analytics, Meta Pixel) lorsque ces outils sont activés.",
            "The form is sent by email through the EmailJS service. If you write to me on WhatsApp, the conversation goes through WhatsApp. The website may also measure visits statistically (Google Analytics, Meta Pixel) when these tools are enabled.",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">
          {t("Combien de temps", "How long")}
        </h2>
        <p>
          {t(
            "Vos informations sont conservées le temps de notre échange, puis au plus 3 ans après notre dernier contact, sauf si vous devenez client (elles suivent alors la durée de notre collaboration).",
            "Your information is kept for the duration of our exchange, then for at most 3 years after our last contact, unless you become a client (it then follows the length of our collaboration).",
          )}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">{t("Vos droits", "Your rights")}</h2>
        <p>
          {t(
            "Conformément à la loi sénégalaise n° 2008-12 sur la protection des données à caractère personnel, vous pouvez demander à consulter, corriger ou supprimer vos informations à tout moment en écrivant à",
            "In accordance with Senegalese law no. 2008-12 on the protection of personal data, you can ask to view, correct or delete your information at any time by writing to",
          )}{" "}
          <a href={`mailto:${EMAIL}`} className="text-accent underline">
            {EMAIL}
          </a>
          .{" "}
          {t(
            "Vous pouvez aussi saisir la Commission de Protection des Données Personnelles (CDP).",
            "You can also contact the Personal Data Protection Commission (CDP).",
          )}
        </p>
      </section>
    </article>
  );
}
