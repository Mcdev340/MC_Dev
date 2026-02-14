import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcdev.vercel.app";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MC Dev – Moussa Corréa",
    short_name: "MC Dev",
    description:
      "Développeur web freelance à Dakar. Sites vitrines, applications web, automatisation et solutions digitales pour PME.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#4f46e5",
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
