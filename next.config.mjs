/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Désactive l'indicateur "Static route" (badge en bas à gauche en dev)
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" }
    ]
  },
  // Favicon : redirige vers l’icône générée (logo agrandi dans l’onglet)
  async redirects() {
    return [
      { source: "/favicon.ico", destination: "/icon", permanent: false },
      // Pages retirées lors du passage en portfolio : les anciens liens
      // (Google, favoris, partages) mènent vers la page la plus proche.
      { source: "/services", destination: "/competences", permanent: true },
      { source: "/processus", destination: "/a-propos", permanent: true },
      { source: "/tarifs", destination: "/contact", permanent: true },
      { source: "/faq", destination: "/contact", permanent: true },
    ];
  },
  // Génération statique des pages pour un chargement plus rapide
  poweredByHeader: false,
};

export default nextConfig;

