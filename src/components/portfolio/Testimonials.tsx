import { getTestimonials } from "@/data/testimonials";
import { tr, type Lang } from "@/lib/i18n";
import { initials } from "@/lib/text";
import { KineticText } from "@/components/ui/KineticText";
import { Reveal } from "@/components/ui/Reveal";

/** Ce que disent les clients : de vraies citations, avec le lien vers leur entreprise. */
export function Testimonials({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section className="section !pt-0" aria-labelledby="temoignages-heading">
      <div className="container-page space-y-12">
        <Reveal className="max-w-3xl space-y-4">
          <p className="eyebrow">{t("Témoignages", "Testimonials")}</p>
          <h2 id="temoignages-heading" className="section-title">
            <KineticText text={t("La confiance, racontée par ceux qui l'ont donnée.", "Trust, in the words of those who gave it.")} />
          </h2>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {getTestimonials(lang).map((item, i) => (
            <Reveal key={item.author} delay={i * 110} className="h-full">
              <figure className="panel panel-hover flex h-full flex-col p-6 sm:p-8">
                <blockquote className="text-lg leading-relaxed text-slate-800 sm:text-xl sm:leading-relaxed">
                  {t(`« ${item.quote} »`, `“${item.quote}”`)}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-8">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 font-display font-bold text-accent"
                    aria-hidden
                  >
                    {initials(item.author)}
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-slate-900">{item.author}</span>
                    <span className="text-slate-600">
                      {item.role},{" "}
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-accent underline-offset-4 hover:underline"
                        >
                          {item.company}
                        </a>
                      ) : (
                        item.company
                      )}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
