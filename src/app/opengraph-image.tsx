import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

/**
 * Image d'aperçu quand on partage un lien du site (WhatsApp, Facebook,
 * LinkedIn…). Format 1200 × 630 attendu par les réseaux sociaux.
 * Les robots des réseaux n'ont pas de cookie de langue : l'image est en français.
 * Garder « alt » et « size » identiques à SITE_SHARE_IMAGE dans lib/seo.ts.
 */
export const alt = "MC Dev – Sites web, applications et IA à Dakar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#1e3a8a";
const GOLD = "#FBBF24";
const ORANGE = "#F97316";

function getLogoDataUrl(): string {
  const buffer = readFileSync(join(process.cwd(), "public", "logo-512.png"));
  return `data:image/png;base64,${buffer.toString("base64")}`;
}

const TAGLINE_ITEMS = ["Web", "Mobile", "IA"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: `linear-gradient(135deg, ${NAVY} 0%, #1e40af 45%, #2563eb 100%)`,
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 300,
            height: 300,
            flexShrink: 0,
            borderRadius: 9999,
            background: "white",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 30px 60px rgba(2, 6, 23, 0.35)",
            overflow: "hidden",
          }}
        >
          {/* Logo agrandi : le fichier a de grandes marges blanches autour du dessin */}
          <img src={getLogoDataUrl()} alt="" width={460} height={460} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>MC Dev</div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 46, lineHeight: 1.2 }}>
            Sites web, applications et IA
          </div>
          <div style={{ display: "flex", marginTop: 4, fontSize: 46, lineHeight: 1.2, color: GOLD }}>
            à Dakar, Sénégal
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 40, fontSize: 28, color: "#dbeafe" }}>
            {TAGLINE_ITEMS.map((item, i) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {i > 0 && <div style={{ width: 10, height: 10, borderRadius: 9999, background: ORANGE }} />}
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
