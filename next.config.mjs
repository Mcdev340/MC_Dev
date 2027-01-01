const isDev = process.env.NODE_ENV === "development";

/**
 * Ce que le navigateur a le droit de charger. Un nouveau service externe
 * (statistiques, vidéo, carte…) doit être ajouté ici, sinon il sera bloqué.
 * 'unsafe-inline' est nécessaire aux scripts en ligne de Next.js et du thème.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://*.googletagmanager.com https://connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://www.facebook.com",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""} https://api.emailjs.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.facebook.com https://connect.facebook.net`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.facebook.com",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Désactive l'indicateur "Static route" (badge en bas à gauche en dev)
  devIndicators: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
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

