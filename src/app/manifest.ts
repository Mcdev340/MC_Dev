import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MC Dev – Moussa Kathieuness Corréa",
    short_name: "MC Dev",
    description:
      "Sites web, applications mobiles, automatisation et IA pour les entreprises du Sénégal.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF7",
    theme_color: "#1E3A8A",
    lang: "fr",
    icons: [
      {
        src: "/logo1.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo1.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
