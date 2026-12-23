import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

const containerStyle = {
  width: 32,
  height: 32,
  display: "flex" as const,
  alignItems: "center" as const,
  justifyContent: "center" as const,
  overflow: "hidden" as const,
  background: "transparent",
};
const imgStyle = { objectFit: "contain" as const };
const fallbackStyle = {
  width: 24,
  height: 24,
  background: "#2DD4BF",
  borderRadius: 4,
};

// Logo agrandi dans le favicon : on lit logo-192.png et on l’affiche en zoom (44px dans 32px) pour remplir l’icône
function getLogoDataUrl(): string {
  try {
    const path = join(process.cwd(), "public", "logo-192.png");
    const buffer = readFileSync(path);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return "";
  }
}

export default function Icon() {
  const logoSrc = getLogoDataUrl();
  return new ImageResponse(
    (
      <div style={containerStyle}>
        {logoSrc ? (
          <img src={logoSrc} alt="" width={44} height={44} style={imgStyle} />
        ) : (
          <div style={fallbackStyle} />
        )}
      </div>
    ),
    { ...size }
  );
}
