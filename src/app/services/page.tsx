import type { Metadata } from "next";
import { CTA, WHATSAPP_MESSAGES, whatsappLink } from "@/lib/constants";
import { services } from "@/data/services";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { PageHeader } from "@/components/ui/PageHeader";
import { CtaBanner } from "@/components/ui/CtaBanner";

export const metadata: Metadata = {
  title: "Services – Sites web, applications mobiles, automatisation et IA",
  description:
    "Développement web, développement mobile, automatisation et intelligence artificielle à Dakar : des outils numériques simples qui font gagner du temps et des clients.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Trois expertises, un seul objectif : faire grandir votre activité."
        lead="Vous pouvez choisir un service, ou les combiner."
      />

      <div className="section">
        <div className="container-page space-y-10 md:space-y-14">
          {services.map((service) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="card scroll-mt-24 overflow-hidden grid lg:grid-cols-[1fr_1.4fr]"
              >
                {/* Colonne titre */}
                <div className="hero-gradient text-white p-6 sm:p-10 flex flex-col gap-5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                    <Icon name={service.icon} className="h-7 w-7" />
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {service.name}
                  </h2>
                  <p className="text-lg text-blue-100 leading-relaxed">{service.tagline}</p>
                  <div className="mt-auto pt-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/20">
                    <p className="text-sm font-semibold uppercase tracking-wide text-gold">
                      Résultat
                    </p>
                    <p className="mt-2 font-semibold leading-relaxed">{service.result}</p>
                  </div>
                </div>

                {/* Colonne détail */}
                <div className="p-6 sm:p-10 flex flex-col gap-7">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-cta-dark">
                      Pour qui
                    </h3>
                    <p className="mt-2 text-slate-700 leading-relaxed">{service.forWho}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-cta-dark">
                      Ce que vous obtenez
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex gap-3 text-slate-700 leading-relaxed">
                          <Icon name="check-circle" className="h-5 w-5 shrink-0 mt-0.5 text-success" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {service.included && (
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-cta-dark">
                        Inclus
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {service.included.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-accent/5 px-3 py-1.5 text-sm font-medium text-accent ring-1 ring-accent/15"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-auto pt-2">
                    <a
                      href={whatsappLink(WHATSAPP_MESSAGES.service(service.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto"
                    >
                      Demander un devis pour ce service
                      <Icon name="arrow-right" className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <CtaBanner
        title="Vous ne savez pas par où commencer ?"
        text="Décrivez-moi votre activité en 2 minutes sur WhatsApp, je vous dis ce qui vous apportera le plus de résultats."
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
      </CtaBanner>
    </>
  );
}
