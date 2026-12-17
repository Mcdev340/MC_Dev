"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { Icon } from "@/components/ui/Icon";
import { ProjectImage } from "./ProjectImage";
import { BrowserFrame } from "./BrowserFrame";
import { useLang } from "@/components/i18n/LangProvider";

type ProjectGalleryProps = {
  images: string[];
  title: string;
  /** Texte de la barre d'adresse des miniatures. */
  address: string;
};

const NAV_BUTTON =
  "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

type ThumbnailsProps = {
  images: string[];
  address: string;
  caption: (i: number) => string;
  onOpen: (i: number) => void;
};

function Thumbnails({ images, address, caption, onOpen }: ThumbnailsProps) {
  const { t } = useLang();
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {images.map((src, i) => (
        <li key={src}>
          <button
            type="button"
            onClick={() => onOpen(i)}
            className="group block w-full overflow-hidden rounded-2xl border border-slate-200 bg-surface text-left shadow-soft transition hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label={t(`Agrandir : ${caption(i)}`, `Enlarge: ${caption(i)}`)}
          >
            <BrowserFrame address={address}>
              <div className="relative aspect-[2/1] overflow-hidden bg-slate-100">
                <ProjectImage
                  src={src}
                  alt={caption(i)}
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/0 transition group-hover:bg-[#0f172a]/40">
                  <span className="flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-slate-900 opacity-0 shadow-soft transition group-hover:opacity-100">
                    <Icon name="eye" className="h-4 w-4" />
                    {t("Agrandir", "Enlarge")}
                  </span>
                </span>
              </div>
            </BrowserFrame>
          </button>
        </li>
      ))}
    </ul>
  );
}

type LightboxProps = {
  dialogRef: RefObject<HTMLDialogElement>;
  src: string;
  label: string;
  position: string;
  hasSeveral: boolean;
  onStep: (delta: number) => void;
  onClose: () => void;
};

/** Fenêtre native <dialog> : Échap ferme, flèches gauche/droite pour naviguer. */
function Lightbox({ dialogRef, src, label, position, hasSeveral, onStep, onClose }: LightboxProps) {
  const { t } = useLang();
  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") onStep(1);
    if (e.key === "ArrowLeft") onStep(-1);
  };
  // Un clic sur le fond (hors image et boutons) ferme la fenêtre.
  const onBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onKeyDown={onKeyDown}
      onClick={onBackdropClick}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 backdrop:bg-[#020617]/90 backdrop:backdrop-blur-sm sm:p-8"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-blue-100">{label}</p>
          <button type="button" onClick={onClose} className={NAV_BUTTON} aria-label={t("Fermer", "Close")}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl bg-[#0f172a]">
          <ProjectImage src={src} alt={label} className="object-contain" sizes="100vw" />
        </div>
        {hasSeveral && (
          <div className="flex items-center justify-center gap-4">
            <button type="button" onClick={() => onStep(-1)} className={NAV_BUTTON} aria-label={t("Capture précédente", "Previous screenshot")}>
              <Icon name="arrow-right" className="h-5 w-5 rotate-180" />
            </button>
            <span className="min-w-[4rem] text-center text-sm font-semibold text-white">{position}</span>
            <button type="button" onClick={() => onStep(1)} className={NAV_BUTTON} aria-label={t("Capture suivante", "Next screenshot")}>
              <Icon name="arrow-right" className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

/** Miniatures des captures ; un clic ouvre la capture en grand. */
export function ProjectGallery({ images, title, address }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const { t } = useLang();
  const caption = (i: number) =>
    t(`${title} – capture ${i + 1} sur ${count}`, `${title} – screenshot ${i + 1} of ${count}`);

  // La page ne défile pas derrière la fenêtre ; on rétablit à la fermeture (Échap compris).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const restoreScroll = () => {
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", restoreScroll);
    return () => {
      dialog.removeEventListener("close", restoreScroll);
      restoreScroll();
    };
  }, []);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  if (count === 0) return null;

  // Un seul conteneur : sinon un parent « space-y-* » donnerait une marge à la fenêtre.
  return (
    <div>
      <Thumbnails images={images} address={address} caption={caption} onOpen={open} />
      <Lightbox
        dialogRef={dialogRef}
        src={images[index]}
        label={caption(index)}
        position={`${index + 1} / ${count}`}
        hasSeveral={count > 1}
        onStep={(delta) => setIndex((i) => (i + delta + count) % count)}
        onClose={() => dialogRef.current?.close()}
      />
    </div>
  );
}
