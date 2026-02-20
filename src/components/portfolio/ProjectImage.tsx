"use client";

import Image from "next/image";
import { useState } from "react";

const FALLBACK =
  "https://placehold.co/800x500/1e293b/475569.webp?text=Projet";

type ProjectImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ProjectImage({
  src,
  alt,
  fill = true,
  className = "",
  sizes,
  priority
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);
  const effectiveSrc = failed ? FALLBACK : src;
  // Images locales (/projects/...) : pas d'optimisation pour éviter les échecs d'affichage (ex. ndakaru-consulting)
  const isLocal = effectiveSrc.startsWith("/");

  return (
    <Image
      src={effectiveSrc}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      unoptimized={isLocal}
      loading={priority ? "eager" : "lazy"}
      placeholder="blur"
      blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjUwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAwIiBoZWlnaHQ9IjUwMCIgZmlsbD0iIzEwMTcyYSIvPjwvc3ZnPg=="
      onError={() => setFailed(true)}
    />
  );
}
