import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MC Dev – Moussa Kathieuness Corréa",
    short_name: "MC Dev",
    description:
      "Portfolio de Moussa Kathieuness Corréa, développeur full stack, mobile et IA à Dakar.",
    start_url: "/",
    display: "standalone",
    background_color: "#050810",
    theme_color: "#050A16",
    lang: "fr",
    icons: [
      {
        src: "/logo-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
