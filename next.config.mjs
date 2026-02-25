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
  // Évite le 404 sur /favicon.ico (le navigateur le demande par défaut)
  async redirects() {
    return [
      { source: "/favicon.ico", destination: "/logo1.png", permanent: false },
    ];
  },
  // Génération statique des pages pour un chargement plus rapide
  poweredByHeader: false,
};

export default nextConfig;

