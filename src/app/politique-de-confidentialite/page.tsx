import type { Metadata } from "next";
import { EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  robots: { index: false, follow: true },
};

const collectedFields = [
  "nom et prénom",
  "entreprise ou activité",
  "numéro WhatsApp",
  "adresse e-mail (si vous la donnez)",
  "service souhaité, budget et délai",
  "votre message",
];

export default function PolitiqueConfidentialitePage() {
  return (
    <article className="container-page max-w-3xl py-12 sm:py-16 space-y-8 text-slate-700 leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        Politique de confidentialité
      </h1>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Ce que je collecte</h2>
        <p>Quand vous remplissez le formulaire de contact, je reçois :</p>
        <ul className="list-disc pl-6 space-y-1">
          {collectedFields.map((field) => (
            <li key={field}>{field}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Pourquoi</h2>
        <p>
          Uniquement pour vous recontacter et préparer votre devis, avec votre
          accord (la case à cocher du formulaire). Vos informations ne sont ni
          vendues ni partagées à des fins commerciales.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Comment elles circulent</h2>
        <p>
          Le formulaire est transmis par e-mail grâce au service EmailJS. Si
          vous m&apos;écrivez sur WhatsApp, l&apos;échange passe par WhatsApp.
          Le site peut aussi mesurer les visites de façon statistique (Google
          Analytics, Meta Pixel) lorsque ces outils sont activés.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Combien de temps</h2>
        <p>
          Vos informations sont conservées le temps de notre échange, puis au
          plus 3 ans après notre dernier contact, sauf si vous devenez client
          (elles suivent alors la durée de notre collaboration).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Vos droits</h2>
        <p>
          Conformément à la loi sénégalaise n° 2008-12 sur la protection des
          données à caractère personnel, vous pouvez demander à consulter,
          corriger ou supprimer vos informations à tout moment en écrivant à{" "}
          <a href={`mailto:${EMAIL}`} className="text-accent underline">
            {EMAIL}
          </a>
          . Vous pouvez aussi saisir la Commission de Protection des Données
          Personnelles (CDP).
        </p>
      </section>
    </article>
  );
}
