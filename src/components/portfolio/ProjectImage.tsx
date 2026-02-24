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
      // Pour les nombreuses captures d'écran de projets, on évite
      // l'optimisation et le blur pour réduire le travail côté serveur.
      unoptimized={isProjectImage}
      placeholder={isProjectImage ? "empty" : "blur"}
    />
  );
}
