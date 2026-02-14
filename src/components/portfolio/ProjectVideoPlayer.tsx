"use client";

import { useState } from "react";

type Props = {
  src: string;
  title: string;
};

export function ProjectVideoPlayer({ src, title }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  const normalizedSrc = (() => {
    if (src.includes("youtube.com/embed")) return src;
    if (src.includes("youtube.com/watch")) return src.replace("watch?v=", "embed/");
    if (src.includes("youtu.be/")) {
      const id = src.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return src;
  })();

  const isYoutube = normalizedSrc.includes("youtube.com/embed");

  if (!isPlaying) {
    return (
      <button
        type="button"
        className="group relative flex h-full w-full items-center justify-center bg-gradient-to-br from-white/5 via-white/10 to-white/5"
        onClick={() => setIsPlaying(true)}
      >
        <div className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white shadow-soft group-hover:bg-white/20 transition-colors">
          ▶ Lancer la démonstration
        </div>
      </button>
    );
  }

  return isYoutube ? (
    <iframe
      src={normalizedSrc}
      title={title}
      className="h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <video
      src={normalizedSrc}
      controls
      className="h-full w-full object-contain"
      preload="metadata"
    >
      Votre navigateur ne prend pas en charge la lecture de vidéos.
    </video>
  );
}

