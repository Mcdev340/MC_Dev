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
    ];
  },
  // Génération statique des pages pour un chargement plus rapide
  poweredByHeader: false,
};

export default nextConfig;

