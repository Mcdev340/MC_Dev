import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { pricingItems, pricingNotes } from "@/data/pricing";
import { faqItems, pricingFaqIds } from "@/data/faq";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Tarifs – Des prix clairs, sans surprise",
  description:
    "Site vitrine à partir de 250 000 FCFA, assistant WhatsApp IA, automatisation, applications web et mobiles. Devis gratuit sous 48 h, paiement en 2 fois par Wave ou Orange Money.",
};

export default function TarifsPage() {
  const pricingFaq = faqItems.filter((item) => pricingFaqIds.includes(item.id));

  return (
    <>
      <PageHeader
        eyebrow="Tarifs"
        title="Des prix clairs, sans surprise."
        lead="Chaque projet est unique : ces tarifs sont des points de départ, et votre devis détaillé est gratuit."
      />

      <section className="section" aria-labelledby="tarifs-grille">
        <h2 id="tarifs-grille" className="sr-only">
          Grille des tarifs
        </h2>
        <div className="container-page space-y-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pricingItems.map((item, i) => (
              <Reveal key={item.id} delay={(i % 3) * 80} className="h-full">
                <article
                  className={`card card-hover relative h-full p-6 sm:p-7 flex flex-col gap-4 ${
                    item.highlight ? "ring-2 ring-cta" : ""
                  }`}
                >
                  {item.highlight && (
                    <span className="absolute -top-3 left-6 rounded-full bg-gold px-3 py-1 text-xs font-bold text-slate-900">
                      Le plus complet
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed flex-1">{item.included}</p>
                  <div className="space-y-1 border-t border-slate-100 pt-4">
                    <p className="font-display text-xl font-bold text-accent">{item.price}</p>
                    <p className="flex items-center gap-2 text-sm text-slate-500">
                      <Icon name="clock" className="h-4 w-4" />
                      {item.delay}
                    </p>
                  </div>
                  <a
                    href={whatsappLink(WHATSAPP_MESSAGES.offer(item.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={item.highlight ? "btn-primary" : "btn-ghost"}
                  >
                    Demander un devis
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <ul className="grid gap-4 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 sm:grid-cols-2">
              {pricingNotes.map((note) => (
                <li key={note} className="flex gap-3 text-slate-700 leading-relaxed">
                  <Icon name="check-circle" className="h-5 w-5 shrink-0 mt-0.5 text-success" />
                  {note}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white border-y border-slate-200">
        <div className="container-page max-w-3xl space-y-8">
          <Reveal className="space-y-3">
            <h2 className="section-title">Les questions qu&apos;on me pose le plus</h2>
          </Reveal>
          <FaqAccordion items={pricingFaq} />
          <Link href="/faq" className="inline-flex items-center gap-1 font-semibold text-accent hover:gap-2 transition-all">
            Toutes les questions
            <Icon name="arrow-right" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CtaBanner
        title="Recevez votre devis détaillé, gratuitement"
        text="Dites-moi ce dont vous avez besoin : je vous envoie un devis clair sous 48 h, sans engagement."
      >
        <Link href="/contact#formulaire" className="btn-primary">
          {CTA.quote}
        </Link>
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light"
        >
          {CTA.whatsapp}
        </a>
      </CtaBanner>
    </>
  );
}
