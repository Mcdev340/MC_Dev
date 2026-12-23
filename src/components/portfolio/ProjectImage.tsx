import Image from "next/image";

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
  const isProjectImage = src.startsWith("/projects/");

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      // Les captures sont optimisées par Next.js (redimensionnées à la taille
      // affichée, en WebP/AVIF) : un PNG de 1 Mo devient quelques dizaines de Ko.
      // Pas de flou d'attente pour elles (il faudrait une miniature par image).
      placeholder={isProjectImage ? "empty" : "blur"}
    />
  );
}
