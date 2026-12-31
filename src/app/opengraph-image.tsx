import { ImageResponse } from "next/og";

/**
 * Image d'aperçu quand on partage un lien du site (WhatsApp, Facebook,
 * LinkedIn…). Format 1200 × 630 attendu par les réseaux sociaux.
 * Les robots des réseaux n'ont pas de cookie de langue : l'image est en français.
 * Garder « alt » et « size » identiques à SITE_SHARE_IMAGE dans lib/seo.ts.
 */
export const alt = "Moussa Kathieuness Corréa – Développeur full stack, mobile et IA à Dakar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NIGHT = "#050A16";
const CYAN = "#22D3EE";
/** Anneaux en haut à droite, à l'écart du texte. */
const RINGS = { x: 1090, y: 120, sizes: [420, 330, 245, 165], core: 60 };

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(135deg, ${NIGHT} 0%, #081426 60%, #0B2A40 100%)`,
          color: "white",
        }}
      >
        {/* Courbes de niveau, comme sur la sphère de l'accueil */}
        {RINGS.sizes.map((ring, i) => (
          <div
            key={ring}
            style={{
              position: "absolute",
              left: RINGS.x - ring / 2,
              top: RINGS.y - ring / 2,
              width: ring,
              height: ring,
              borderRadius: 9999,
              border: `2px solid rgba(34, 211, 238, ${0.22 + i * 0.14})`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: RINGS.x - RINGS.core / 2,
            top: RINGS.y - RINGS.core / 2,
            width: RINGS.core,
            height: RINGS.core,
            borderRadius: 9999,
            background: CYAN,
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px" }}>
          <div style={{ display: "flex", fontSize: 34, color: "#dbeafe" }}>Moussa Kathieuness Corréa</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 22, fontSize: 82, lineHeight: 1.06, letterSpacing: -3 }}>
            <div style={{ display: "flex" }}>Je construis</div>
            <div style={{ display: "flex", color: CYAN }}>des apps web, mobiles</div>
            <div style={{ display: "flex", color: CYAN }}>et des agents IA</div>
            <div style={{ display: "flex" }}>qui travaillent pour vous.</div>
          </div>
          <div style={{ display: "flex", marginTop: 34, fontSize: 28, color: "#a5b4cb" }}>
            Développeur full stack, mobile et IA à Dakar
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
