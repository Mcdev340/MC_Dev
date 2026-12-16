/**
 * Témoignages : uniquement de vrais clients, avec leur accord.
 */
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  companyUrl?: string;
  /** Slug de la réalisation liée, si elle existe. */
  projectSlug?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Une collaboration professionnelle et sécurisante. Moussa livre des projets de qualité dans les délais convenus. Nous nous sentons en totale confiance pour lui confier nos développements. Un partenaire fiable sur lequel on peut compter.",
    author: "Babacar Sane",
    role: "CEO",
    company: "Optima IA",
    companyUrl: "https://www.optimaia.sn/",
    projectSlug: "optima-ia",
  },
  {
    quote:
      "Rigueur, transparence et maîtrise technique : Moussa est quelqu'un de discipliné, passionné et qui inspire confiance dès les premiers échanges. Notre collaboration nous a rassurés sur la sécurité et la pérennité de nos solutions. Je le recommande sans réserve.",
    author: "Issa Bathily",
    role: "CEO",
    company: "Bigitalis",
    companyUrl: "https://bigitalis.com/",
    projectSlug: "bigitalis",
  },
];

export function getTestimonialForProject(slug: string): Testimonial | undefined {
  return testimonials.find((t) => t.projectSlug === slug);
}
