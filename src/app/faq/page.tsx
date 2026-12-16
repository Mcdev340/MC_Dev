import type { Metadata } from "next";
import Link from "next/link";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { faqItems } from "@/data/faq";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ – Vos questions avant de travailler ensemble",
  description:
    "Propriété du site, délais, paiement par Wave ou Orange Money, frais après la livraison, assistant WhatsApp en wolof : les réponses claires avant de lancer votre projet.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHeader
        eyebrow="FAQ"
        title="Vos questions, mes réponses claires."
        lead="Avant de vous lancer, vous voulez être rassuré : à qui appartient le site, combien ça coûte vraiment, et si je serai encore là après. Voici les réponses."
      />

      <section className="section">
        <div className="container-page max-w-3xl">
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <CtaBanner
        title="Une autre question ?"
        text="Posez-la-moi directement : je vous réponds sous 24 h."
      >
        <a
          href={whatsappLink(WHATSAPP_MESSAGES.home)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          <Icon name="message" className="h-5 w-5" />
          {CTA.whatsapp}
        </a>
        <Link href="/contact" className="btn-ghost-light">
          {CTA.discuss}
        </Link>
      </CtaBanner>
    </>
  );
}
