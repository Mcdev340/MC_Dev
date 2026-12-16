import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, LOCATION, PHONE_DISPLAY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false, follow: true },
};

export default function MentionsLegalesPage() {
  return (
    <article className="container-page max-w-3xl py-12 sm:py-16 space-y-8 text-slate-700 leading-relaxed">
      <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
        Mentions légales
      </h1>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Éditeur du site</h2>
        <p>
          MC Dev – Moussa Kathieuness Corréa
          <br />
          {LOCATION}
          <br />
          E-mail :{" "}
          <a href={`mailto:${EMAIL}`} className="text-accent underline">
            {EMAIL}
          </a>
          <br />
          Téléphone : {PHONE_DISPLAY}
        </p>
        <p>Directeur de la publication : Moussa Kathieuness Corréa.</p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Hébergement</h2>
        <p>
          Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina,
          CA 91723, États-Unis – vercel.com.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Propriété intellectuelle</h2>
        <p>
          Les textes, images et éléments graphiques de ce site sont la propriété
          de MC Dev, sauf mention contraire. Les captures des réalisations
          clients sont présentées avec leur accord. Toute reproduction sans
          autorisation est interdite.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold text-slate-900">Données personnelles</h2>
        <p>
          Pour savoir comment vos informations sont utilisées, consultez la{" "}
          <Link href="/politique-de-confidentialite" className="text-accent underline">
            politique de confidentialité
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
