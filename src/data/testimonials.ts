/**
 * Témoignages : uniquement de vrais clients, avec leur accord.
 * La citation anglaise est une traduction de la citation originale en français.
 */
import type { Lang } from "@/lib/i18n";

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  companyUrl?: string;
  /** Slug de la réalisation liée, si elle existe. */
  projectSlug?: string;
};

type TestimonialSource = Omit<Testimonial, "quote"> & { quote: { fr: string; en: string } };

const testimonialSources: TestimonialSource[] = [
  {
    quote: {
      fr: "Une collaboration professionnelle et sécurisante. Moussa livre des projets de qualité dans les délais convenus. Nous nous sentons en totale confiance pour lui confier nos développements. Un partenaire fiable sur lequel on peut compter.",
      en: "A professional and reassuring collaboration. Moussa delivers quality projects on the agreed deadlines. We feel completely confident entrusting him with our development work. A reliable partner you can count on.",
    },
    author: "Babacar Sane",
    role: "CEO",
    company: "Optima IA",
    companyUrl: "https://www.optimaia.sn/",
    projectSlug: "optima-ia",
  },
  {
    quote: {
      fr: "Rigueur, transparence et maîtrise technique : Moussa est quelqu'un de discipliné, passionné et qui inspire confiance dès les premiers échanges. Notre collaboration nous a rassurés sur la sécurité et la pérennité de nos solutions. Je le recommande sans réserve.",
      en: "Rigor, transparency and technical mastery: Moussa is disciplined, passionate and inspires trust from the very first conversations. Working together reassured us about the security and longevity of our solutions. I recommend him without reservation.",
    },
    author: "Issa Bathily",
    role: "CEO",
    company: "Bigitalis",
    companyUrl: "https://bigitalis.com/",
    projectSlug: "bigitalis",
  },
];

export function getTestimonials(lang: Lang): Testimonial[] {
  return testimonialSources.map((t) => ({ ...t, quote: t.quote[lang] }));
}

export function getTestimonialForProject(slug: string, lang: Lang): Testimonial | undefined {
  return getTestimonials(lang).find((t) => t.projectSlug === slug);
}
