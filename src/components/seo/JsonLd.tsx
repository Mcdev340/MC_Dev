const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export function JsonLd() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Moussa Kathieuness Corréa",
    jobTitle: "Développeur full stack et mobile, spécialiste IA et automatisation",
    description:
      "Développeur full stack et mobile à Dakar, spécialiste en intelligence artificielle et automatisation : applications web, mobiles et solutions d'IA.",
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
      "Développement mobile",
      "Next.js",
      "React",
      "TypeScript",
      "Django",
      "Flutter",
      "Intelligence artificielle",
      "Automatisation",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "MC Dev – Moussa Kathieuness Corréa",
    description:
      "Sites web, applications mobiles, automatisation et IA à Dakar.",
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
