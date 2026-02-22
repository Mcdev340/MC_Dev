const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export function JsonLd() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Moussa Corréa",
    jobTitle: "Consultant en solutions digitales & performance",
    description:
      "Consultant en solutions digitales & performance à Dakar, Sénégal. Spécialisé en sites vitrines Next.js, applications web React/Django, automatisation pour PME et entrepreneurs.",
    url: SITE_URL,
    image: `${SITE_URL}/logo1.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dakar",
      addressRegion: "Dakar",
      addressCountry: "SN",
    },
    areaServed: { "@type": "Country", name: "Sénégal" },
    knowsAbout: [
      "Développement web",
      "Next.js",
      "React",
      "Django",
      "Automatisation",
      "Data",
      "Solutions digitales",
      "Sites vitrines",
      "E-commerce",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "MC Dev – Moussa Corréa",
    description:
      "Consultant en solutions digitales & performance à Dakar. Sites vitrines, applications web, automatisation.",
    inLanguage: "fr-FR",
    publisher: { "@id": `${SITE_URL}/#person` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
