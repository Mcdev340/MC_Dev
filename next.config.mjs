/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co", pathname: "/**" }
    ]
  },
  // Génération statique des pages pour un chargement plus rapide
  poweredByHeader: false,
};

export default nextConfig;

