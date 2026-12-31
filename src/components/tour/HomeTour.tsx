"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis } from "@/components/motion/SmoothScroll";
import { tourState } from "./tourState";

/** Hauteur de l'en-tête fixe : les pièces s'arrêtent juste dessous. */
const HEADER_OFFSET = 64;
/** Longueur de défilement (en hauteurs d'écran) pour une unité de timeline. */
const SCROLL_PER_UNIT = 0.65;
/** Longueur (en hauteurs d'écran) de la plongée dans la sphère, selon la mise en scène. */
const DIVE_SCREENS = { stage: 1.2, flow: 0.9 } as const;
/** Pause (en unités de timeline) une fois une pièce figée arrivée, pour la voir en entier. */
const HOLD = 0.7;
/** Fin de la plongée (part de sa longueur) : la lumière se dissipe pendant que « À propos » monte. */
const FLASH_REVEAL = 0.4;
/** Pièces figées : le calque attend que le titre soit en place avant de s'ouvrir (pas d'écran vide). */
const OPEN_DELAY = 0.18;
/** Part d'écran dont une pièce remonte sous la précédente : le passage est d'autant plus court. */
const TUCK = 0.3;
/** Bandes du passage « vague », et décalage entre deux bandes voisines. */
const WAVE_BANDS = 6;
const WAVE_STAGGER = 0.12;
/** Mots d'un titre animé (voir KineticText). */
const WORDS = ".kt__w";
/** En dessous de cette largeur, les pièces ne sont jamais figées. */
const STAGE_MIN_WIDTH = 768;

export type TourStop = { id: string; label: string };

type Mode = "stage" | "flow" | "none";
type OverlayState = { in: number; out: number };
type Overlay = { el: HTMLElement; state: OverlayState; run: () => void };
type OverlayName = "flash" | "wave" | "tunnel" | "iris" | "exit";
type TourUi = {
  setActive: (index: number) => void;
  setMapOn: (on: boolean) => void;
  stopTargets: { current: (() => number)[] };
};

/**
 * Visite de l'accueil, pilotée par le défilement (GSAP ScrollTrigger).
 *
 * Entrée (data-tour-entry) puis pièces (data-tour-room, dans l'ordre).
 * Chaque pièce nomme son passage d'entrée (data-tour-enter) : un calque plein
 * écran couvre ce qu'on quitte, puis s'ouvre sur la pièce suivante :
 *   flash  → tunnel de lumière (sortie de la sphère)
 *   wave   → des bandes de couleur montent l'une après l'autre, puis s'envolent
 *   tunnel → un disque sombre puis des anneaux qui filent
 *   iris   → un diaphragme se ferme puis se rouvre
 *   exit   → une fente de lumière s'élargit
 *
 * Deux mises en scène, choisies selon la place réelle (et revues quand la
 * fenêtre change de taille). Dans les deux, la première pièce (À propos) n'est
 * jamais figée : elle défile normalement.
 *   stage → chaque pièce tient à l'écran : les suivantes sont figées le temps de la
 *           visiter, les pièces s'échangent derrière le calque.
 *   flow  → téléphone, tablette en hauteur, petit écran : les pièces défilent,
 *           le passage se joue à chaque frontière, puis le contenu arrive
 *           élément par élément quand il entre à l'écran.
 * Sans animations (réglage du visiteur), rien n'est appliqué.
 *
 * Repères dans une pièce : data-tour-stage (le contenu), data-tour-text,
 * data-tour-card, data-tour-fade, data-tour-photo, data-tour-figure +
 * data-count, data-tour-cta, data-tour-track(-wrap), data-tour-line,
 * data-tour-step. Dans un titre, KineticText fournit les mots (.kt__w) : ils se
 * lèvent un par un au lieu de basculer en bloc.
 */
export function HomeTour({ children, stops }: { children: ReactNode; stops: TourStop[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [mapOn, setMapOn] = useState(false);
  /** Pour le plan : où se trouve chaque pièce une fois son contenu arrivé. */
  const stopTargets = useRef<(() => number)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ui: TourUi = { setActive, setMapOn, stopTargets };
    let mode: Mode | null = null;
    let teardown: (() => void) | null = null;
    let unmounted = false;

    const apply = () => {
      const next = pickMode(root, reduce.matches);
      if (next === mode) return;
      teardown?.();
      teardown = null;
      mode = next;
      if (next !== "none") teardown = buildTour(root, next, ui);
      ScrollTrigger.refresh();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(apply, 250);
    };

    apply();
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", apply);
    // Les polices changent la hauteur des blocs : on revoit le mode puis les positions.
    document.fonts?.ready.then(() => {
      if (unmounted) return;
      apply();
      ScrollTrigger.refresh();
    });

    return () => {
      unmounted = true;
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", apply);
      teardown?.();
    };
  }, []);

  const goTo = (index: number) => {
    const target = stopTargets.current[index]?.();
    if (target === undefined) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.8 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <div ref={rootRef}>
      {children}

      {/* Calques de passage entre les pièces (décoratifs) */}
      <div data-overlay="flash" className="tour-flash" aria-hidden />
      <div data-overlay="wave" className="tour-wave" aria-hidden>
        {Array.from({ length: WAVE_BANDS }, (_, index) => (
          <div key={index} className="tour-wave__band" />
        ))}
      </div>
      <div data-overlay="tunnel" className="tour-tunnel" aria-hidden>
        <div className="tour-tunnel__rings" />
      </div>
      <div data-overlay="iris" className="tour-iris" aria-hidden>
        <div className="tour-iris__ring" />
      </div>
      <div data-overlay="exit" className="tour-exit" aria-hidden>
        <div className="tour-exit__beam" />
      </div>

      {/* Plan de la visite (grand écran, pièces figées) */}
      {mapOn && (
        <nav
          aria-label="Plan de la visite"
          className={`tour-map fixed right-3 top-1/2 z-[45] hidden -translate-y-1/2 transition-opacity duration-500 lg:block 2xl:right-8 ${
            active >= 0 ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <ol className="flex flex-col items-end gap-4">
            {stops.map((stop, index) => {
              const current = index === active;
              return (
                <li key={stop.id}>
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={current ? "step" : undefined}
                    className="group relative -m-1.5 flex items-center p-1.5 focus-visible:outline-none"
                  >
                    {/* Étiquette verticale le long du point (la marge est étroite sur
                        portable), horizontale sur très grand écran */}
                    <span
                      className={`pointer-events-none absolute right-full top-1/2 mr-1.5 -translate-y-1/2 rotate-180 whitespace-nowrap rounded-full bg-[#081426] px-1 py-2.5 text-xs font-semibold text-white transition duration-300 [writing-mode:vertical-rl] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 2xl:mr-2 2xl:rotate-0 2xl:px-2.5 2xl:py-1 2xl:[writing-mode:horizontal-tb] ${
                        current ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
                      }`}
                    >
                      {stop.label}
                    </span>
                    <span
                      className={`block rounded-full transition-all duration-500 group-focus-visible:ring-2 group-focus-visible:ring-neon ${
                        current
                          ? "h-7 w-2.5 bg-accent"
                          : "h-2.5 w-2.5 bg-slate-400/60 group-hover:bg-accent"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      )}
    </div>
  );
}

/**
 * Choisit la mise en scène : pièces figées seulement si chacune tient
 * entièrement sous l'en-tête, sinon défilement libre avec passages.
 */
function pickMode(root: HTMLElement, reducedMotion: boolean): Mode {
  if (reducedMotion) return "none";
  if (window.innerWidth < STAGE_MIN_WIDTH) return "flow";
  const visible = window.innerHeight - HEADER_OFFSET;
  const rooms = Array.from(root.querySelectorAll<HTMLElement>("[data-tour-room]"));
  const fits = rooms.every((room) => {
    const stage = room.querySelector<HTMLElement>("[data-tour-stage]");
    if (!stage) return false;
    const style = getComputedStyle(room);
    return stage.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) <= visible + 2;
  });
  return fits ? "stage" : "flow";
}

/** Met la visite en place dans le mode donné ; renvoie de quoi tout défaire. */
function buildTour(root: HTMLElement, mode: "stage" | "flow", ui: TourUi): () => void {
  const all = (selector: string, scope: ParentNode = root) => Array.from(scope.querySelectorAll<HTMLElement>(selector));
  const one = (selector: string, scope: ParentNode = root) => scope.querySelector<HTMLElement>(selector);

  const entry = one("[data-tour-entry]");
  const rooms = all("[data-tour-room]");
  if (!entry || rooms.length === 0) return () => undefined;

  const stage = mode === "stage";
  const counters = all("[data-count]").map((el) => ({ el, text: el.textContent ?? "" }));
  /** Appels différés et tweens créés hors du contexte (à tuer au démontage). */
  const loose: (gsap.core.Tween | gsap.core.Timeline)[] = [];
  let alive = true;
  let overlapped: HTMLElement[] = [];
  let overlays: Partial<Record<OverlayName, Overlay | null>> = {};
  let overlap = () => undefined as void;

  tourState.enabled = true;
  root.classList.add("tour-on");
  if (stage) root.classList.add("tour-desktop");
  ui.setMapOn(stage);
  ui.stopTargets.current = [];

  const ctx = gsap.context(() => {
    const visibleHeight = () => window.innerHeight - HEADER_OFFSET;
    const entryTooTall = () => entry.offsetHeight > visibleHeight();
    const maxRadius = () => Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40;

    /* ---------- Calques de passage ---------- */
    const makeOverlay = (name: OverlayName, paint: (el: HTMLElement, s: OverlayState) => void): Overlay | null => {
      const el = one(`[data-overlay='${name}']`);
      if (!el) return null;
      const state = { in: 0, out: 0 };
      const run = () => paint(el, state);
      run();
      return { el, state, run };
    };
    const show = (el: HTMLElement, s: OverlayState) => {
      const visible = s.in > 0.001 && s.out < 0.999;
      el.style.visibility = visible ? "visible" : "hidden";
      return visible;
    };

    overlays = {
      flash: makeOverlay("flash", (el, s) => {
        el.style.opacity = String(s.in * (1 - s.out));
      }),
      wave: makeOverlay("wave", (el, s) => {
        if (!show(el, s)) return;
        // Chaque bande part un peu après sa voisine : elle monte du bas, puis sort par le haut
        const span = 1 - WAVE_STAGGER * (WAVE_BANDS - 1);
        const local = (progress: number, index: number) => gsap.utils.clamp(0, 1, (progress - index * WAVE_STAGGER) / span);
        Array.from(el.children).forEach((band, index) => {
          const y = (1 - local(s.in, index) - local(s.out, index)) * 103;
          (band as HTMLElement).style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
        });
      }),
      tunnel: makeOverlay("tunnel", (el, s) => {
        if (!show(el, s)) return;
        el.style.clipPath = s.in < 1 ? `circle(${(s.in * 75).toFixed(2)}% at 50% 50%)` : "none";
        el.style.setProperty("--hole", `${(s.out * maxRadius()).toFixed(1)}px`);
        el.style.setProperty("--zoom", (1 + s.in * 0.5 + s.out * 3.5).toFixed(3));
      }),
      iris: makeOverlay("iris", (el, s) => {
        if (!show(el, s)) return;
        const radius = s.in < 1 ? (1 - s.in) * maxRadius() : s.out * maxRadius();
        el.style.setProperty("--hole", `${radius.toFixed(1)}px`);
      }),
      exit: makeOverlay("exit", (el, s) => {
        if (!show(el, s)) return;
        el.style.setProperty("--slit", Math.max(0.004, s.in).toFixed(4));
        el.style.opacity = String(1 - s.out);
      }),
    };
    const overlayOf = (room: HTMLElement | undefined) =>
      room ? (overlays[(room.dataset.tourEnter ?? "") as OverlayName] ?? null) : null;

    /* ---------- Pièces superposées ---------- */
    // La première pièce se glisse sous l'entrée. Pièces figées : les suivantes se
    // glissent sous la précédente, l'échange se fait derrière le calque. Après une
    // pièce qui défile, la suivante remonte seulement un peu (TUCK), pour que le
    // passage soit court. Toutes restent cachées jusqu'à ce que le calque couvre.
    overlapped = rooms;
    overlap = () => {
      rooms.forEach((room, i) => {
        const height =
          i === 0
            ? Math.min(entry.offsetHeight, visibleHeight())
            : stage && i > 1
              ? rooms[i - 1].offsetHeight
              : window.innerHeight * TUCK;
        room.style.marginTop = `-${height}px`;
      });
    };
    overlap();
    ScrollTrigger.addEventListener("refreshInit", overlap);
    gsap.set(overlapped, { autoAlpha: 0 });

    /* ---------- Entrée : plongée dans la sphère ---------- */
    const firstEnter = overlayOf(rooms[0]);
    const firstGate = makeGate();
    const dive = { value: 0 };
    const entryTl = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: entry,
          start: () => (entryTooTall() ? "bottom bottom" : `top ${HEADER_OFFSET}px`),
          end: () => `+=${window.innerHeight * DIVE_SCREENS[mode] * (1 + FLASH_REVEAL)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onToggle: (self) => self.isActive && ui.setActive(-1),
          onLeave: firstGate.open,
        },
      })
      .to(all("[data-tour-cue]", entry), { autoAlpha: 0, duration: 0.08 }, 0)
      .to(
        all("[data-tour-hero]", entry),
        { opacity: 0, y: -110, scale: 0.9, rotateX: 18, filter: "blur(10px)", duration: 0.34, ease: "power1.in" },
        0.02,
      )
      .to(dive, { value: 1, duration: 1, onUpdate: () => void (tourState.dive = dive.value) }, 0);
    if (firstEnter) entryTl.to(firstEnter.state, { in: 1, duration: 0.26, ease: "power1.in", onUpdate: firstEnter.run }, 0.74);
    entryTl.set(entry, { autoAlpha: 0 }, 1).set(rooms[0], { autoAlpha: 1 }, 1);
    // On sort de la sphère : la lumière se dissipe pendant que la première pièce
    // monte à sa place ; elle y arrive nette, puis continue de défiler.
    if (firstEnter) {
      entryTl.to(
        firstEnter.state,
        {
          out: 1,
          duration: FLASH_REVEAL,
          ease: "power1.out",
          onUpdate: () => {
            firstEnter.run();
            if (firstEnter.state.out > 0.3) firstGate.open();
          },
        },
        1,
      );
    } else {
      entryTl.to({}, { duration: FLASH_REVEAL }, 1);
    }

    revealFlow(rooms[0], rooms[0].dataset.tourRoom ?? "", firstGate);
    ui.stopTargets.current[0] = () => rooms[0].getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    ScrollTrigger.create({
      trigger: rooms[0],
      start: `top ${HEADER_OFFSET + 4}px`,
      end: `bottom ${HEADER_OFFSET}px`,
      onToggle: (self) => self.isActive && ui.setActive(0),
    });

    if (stage) buildStageRooms();
    else buildFlowRooms();

    /* ---------- Pièces figées (tout tient à l'écran) ---------- */
    function buildStageRooms() {
      rooms.forEach((room, i) => {
        if (i === 0) return;
        const kind = room.dataset.tourRoom ?? "";
        const next = rooms[i + 1];
        const enter = overlayOf(room);
        const leave = next ? overlayOf(next) : null;

        // La première pièce défile : le calque la couvre pendant que celle-ci monte
        if (i === 1 && enter) {
          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: room, start: "top 35%", end: `top ${HEADER_OFFSET}px`, scrub: 0.15 },
            })
            // Elle s'efface d'abord : rien d'elle ne reste visible autour du calque
            .to(all("[data-tour-stage]", rooms[0]), { autoAlpha: 0, duration: 0.15 }, 0)
            .to(enter.state, { in: 1, duration: 0.8, onUpdate: enter.run }, 0.15)
            .set(room, { autoAlpha: 1 }, 0.96)
            .to({}, { duration: 0.04 }, 0.96);
        }

        const tl = gsap.timeline({ defaults: { ease: "power3.out" }, paused: true });
        if (enter) tl.to(enter.state, { out: 1, duration: 0.24, ease: "none", onUpdate: enter.run }, OPEN_DELAY);
        const settled = animateRoom(tl, room, kind);
        // Tout est en place : on laisse le temps de voir la pièce complète
        tl.to({}, { duration: HOLD });

        if (leave && next) {
          const at = tl.duration();
          const content = one("[data-tour-stage]", room);
          if (content) tl.to(content, { scale: 0.86, opacity: 0, filter: "blur(8px)", duration: 0.1, ease: "none" }, at);
          // Le calque n'arrive qu'une fois le contenu effacé
          tl.to(leave.state, { in: 1, duration: 0.24, ease: "none", onUpdate: leave.run }, at + 0.1)
            .set(room, { autoAlpha: 0 }, at + 0.34)
            .set(next, { autoAlpha: 1 }, at + 0.34);
        }

        const trigger = ScrollTrigger.create({
          trigger: room,
          animation: tl,
          start: `top ${HEADER_OFFSET}px`,
          end: () => `+=${window.innerHeight * SCROLL_PER_UNIT * tl.duration()}`,
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            if (self.isActive) ui.setActive(i);
            else if (i === rooms.length - 1 && self.direction > 0) ui.setActive(-1);
          },
        });

        const ratio = settled / Math.max(tl.duration(), 0.001);
        ui.stopTargets.current[i] = () => trigger.start + (trigger.end - trigger.start) * ratio;
      });
    }

    /* ---------- Défilement libre (téléphone, tablette, petit écran) ---------- */
    function buildFlowRooms() {
      rooms.forEach((room, i) => {
        if (i === 0) return;
        const gate = makeGate();
        const overlay = overlayOf(room);
        const tl = gsap.timeline({ paused: true });

        // Passage à la frontière : la pièce précédente s'efface, le calque couvre
        // l'écran et y reste le temps que celle-ci monte à sa place, puis s'ouvre :
        // ni l'ancienne pièce ni un espace vide ne se voient.
        tl.to(all("[data-tour-stage]", rooms[i - 1]), { autoAlpha: 0, duration: 0.1, ease: "none" }, 0).set(room, { autoAlpha: 1 }, 0.5);
        if (overlay) {
          tl.to(overlay.state, { in: 1, duration: 0.4, ease: "none", onUpdate: overlay.run }, 0.1).to(
            overlay.state,
            { out: 1, duration: 0.4, ease: "none", onUpdate: overlay.run },
            0.6,
          );
        } else {
          tl.to({}, { duration: 1 });
        }
        ScrollTrigger.create({
          trigger: room,
          animation: tl,
          // Assez tard pour que la fin de la pièce précédente ait été vue
          start: "top 35%",
          end: () => `top ${HEADER_OFFSET - window.innerHeight * 0.06}px`,
          invalidateOnRefresh: true,
          scrub: 0.2,
          onUpdate: (self) => self.progress >= 0.48 && gate.open(),
          onLeave: gate.open,
        });

        revealFlow(room, room.dataset.tourRoom ?? "", gate);
        ui.stopTargets.current[i] = () => room.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      });
    }

    /**
     * Porte d'une pièce : tant que le passage la couvre, les éléments qui
     * entrent à l'écran attendent ; ensuite ils arrivent l'un après l'autre.
     */
    function makeGate() {
      let open = false;
      let waiting: (() => void)[] = [];
      let queue: (() => void)[] = [];
      let scheduled = false;
      const flush = () => {
        scheduled = false;
        if (!alive) return;
        queue.forEach((play, index) => loose.push(gsap.delayedCall(index * 0.09, play)));
        queue = [];
      };
      const run = (play: () => void) => {
        queue.push(play);
        if (!scheduled) {
          scheduled = true;
          requestAnimationFrame(flush);
        }
      };
      return {
        open: () => {
          if (open) return;
          open = true;
          waiting.forEach(run);
          waiting = [];
        },
        add: (play: () => void) => (open ? run(play) : waiting.push(play)),
      };
    }

    /** Contenu d'une pièce en défilement libre : chaque élément arrive en entrant à l'écran. */
    function revealFlow(room: HTMLElement, kind: string, gate: ReturnType<typeof makeGate>) {
      const pick = (selector: string) => all(selector, room);
      const reveal = (
        targets: HTMLElement[],
        from: gsap.TweenVars,
        options: { trigger?: HTMLElement; stagger?: number; duration?: number; onPlay?: () => void } = {},
      ) => {
        if (targets.length === 0) return;
        const tween = gsap.from(targets, {
          ...from,
          duration: options.duration ?? 0.85,
          ease: "power3.out",
          stagger: options.stagger ?? 0,
          paused: true,
        });
        ScrollTrigger.create({
          trigger: options.trigger ?? targets[0],
          start: "top 90%",
          once: true,
          onEnter: () =>
            gate.add(() => {
              tween.play();
              options.onPlay?.();
            }),
        });
      };
      const each = (selector: string, from: gsap.TweenVars, duration?: number) =>
        pick(selector).forEach((el) => reveal([el], from, { duration }));

      pick("[data-tour-text]").forEach((el) => {
        const words = all(WORDS, el);
        if (words.length) reveal(words, { yPercent: 118 }, { trigger: el, stagger: 0.045, duration: 0.8 });
        else reveal([el], { opacity: 0, y: 36 }, {});
      });

      if (kind === "about") {
        each("[data-tour-photo]", { opacity: 0, scale: 0.82, rotateY: -18, y: 30 }, 1.1);
        const figures = pick("[data-tour-figure]");
        const roomCounters = pick("[data-count]");
        roomCounters.forEach((el) => (el.textContent = `${el.dataset.prefix ?? ""}0${el.dataset.suffix ?? ""}`));
        reveal(figures, { opacity: 0, y: 34, scale: 0.9 }, { stagger: 0.1, onPlay: () => countUp(roomCounters) });
        each("[data-tour-cta]", { opacity: 0, y: 24 }, 0.6);
      }

      if (kind === "skills") {
        each("[data-tour-card]", { opacity: 0, y: 70, rotateX: 24, scale: 0.94 }, 0.95);
      }

      if (kind === "projects") {
        const wrap = one("[data-tour-track-wrap]", room) ?? undefined;
        reveal(pick("[data-tour-card]"), { opacity: 0, x: 90, rotateY: -18 }, { trigger: wrap, stagger: 0.1, duration: 0.9 });
      }

      if (kind === "journey") {
        const line = one("[data-tour-line]", room);
        const vertical = line ? line.offsetHeight >= line.offsetWidth : true;
        if (line) {
          // La ligne du temps se dessine au rythme du défilement
          gsap.fromTo(
            line,
            vertical ? { scaleY: 0 } : { scaleX: 0 },
            {
              ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
              ease: "none",
              scrollTrigger: { trigger: line.parentElement ?? line, start: "top 75%", end: "bottom 70%", scrub: 0.5 },
            },
          );
        }
        each("[data-tour-step]", vertical ? { opacity: 0, x: -36 } : { opacity: 0, y: 40 }, 0.75);
      }

      if (kind === "contact") {
        reveal(pick("[data-tour-cta]"), { opacity: 0, y: 30, scale: 0.94 }, { stagger: 0.1, duration: 0.7 });
      }

      each("[data-tour-fade]", { opacity: 0, y: 16 }, 0.7);
    }

    function countUp(targets: HTMLElement[]) {
      targets.forEach((el) => {
        const counter = { value: 0 };
        loose.push(
          gsap.to(counter, {
            value: Number(el.dataset.count),
            duration: 1.3,
            ease: "power2.out",
            onUpdate: () => void (el.textContent = `${el.dataset.prefix ?? ""}${Math.round(counter.value)}${el.dataset.suffix ?? ""}`),
          }),
        );
      });
    }
  }, root);

  return () => {
    alive = false;
    loose.forEach((tween) => tween.kill());
    ctx.revert();
    ScrollTrigger.removeEventListener("refreshInit", overlap);
    overlapped.forEach((room) => (room.style.marginTop = ""));
    Object.values(overlays).forEach((overlay) => overlay?.el.removeAttribute("style"));
    counters.forEach(({ el, text }) => (el.textContent = text));
    tourState.enabled = false;
    tourState.dive = 0;
    root.classList.remove("tour-on", "tour-desktop");
    ui.stopTargets.current = [];
    ui.setMapOn(false);
    ui.setActive(-1);
  };
}

/**
 * Pièces figées : anime le contenu d'une pièce dans sa timeline et renvoie le
 * moment où tout est arrivé (pour le plan de la visite).
 */
function animateRoom(tl: gsap.core.Timeline, room: HTMLElement, kind: string): number {
  const all = (selector: string) => Array.from(room.querySelectorAll<HTMLElement>(selector));
  const texts = all("[data-tour-text]").filter((el) => !el.querySelector(WORDS));
  const words = all(`[data-tour-text] ${WORDS}`);

  // Titres : les mots se lèvent pendant que le calque s'ouvre, le reste suit
  if (words.length) tl.from(words, { yPercent: 118, stagger: { amount: 0.1 }, duration: 0.2 }, 0.06);
  if (texts.length) tl.from(texts, { opacity: 0, y: 40, stagger: 0.03, duration: 0.18 }, 0.04);

  if (kind === "skills") {
    // Les cartes surgissent du fond de la pièce, l'une après l'autre
    tl.from(
      all("[data-tour-card]"),
      { opacity: 0, z: -700, y: 120, rotateX: 40, scale: 0.7, filter: "blur(10px)", stagger: 0.05, duration: 0.26 },
      0.04,
    ).from(all("[data-tour-fade]"), { opacity: 0, y: 30, duration: 0.2 }, 0.15);
    return 0.45;
  }

  if (kind === "projects") {
    tl.from(
      all("[data-tour-card]"),
      { opacity: 0, x: 240, rotateY: -35, z: -200, stagger: 0.04, duration: 0.26 },
      0.04,
    ).from(all("[data-tour-fade]"), { opacity: 0, duration: 0.2 }, 0.1);
    const settled = tl.duration();
    // La galerie défile de côté au rythme de la molette, si elle dépasse vraiment
    const track = room.querySelector<HTMLElement>("[data-tour-track]");
    const wrap = room.querySelector<HTMLElement>("[data-tour-track-wrap]");
    if (track && wrap) {
      const distance = () => Math.max(0, track.scrollWidth - wrap.clientWidth);
      const overflow = distance() / Math.max(wrap.clientWidth, 1);
      if (overflow > 0.05) {
        tl.to(track, { x: () => -distance(), duration: Math.min(1.6, 0.3 + overflow * 1.4), ease: "none" });
      }
    }
    return settled;
  }

  if (kind === "journey") {
    // La ligne du temps se dessine, les étapes s'allument à son passage
    const steps = all("[data-tour-step]");
    tl.from(all("[data-tour-line]"), { scaleX: 0, scaleY: 0, duration: 0.5, ease: "none" }, 0.05).from(
      steps,
      { opacity: 0, y: 60, scale: 0.85, filter: "blur(6px)", stagger: 0.4 / Math.max(steps.length, 1), duration: 0.2 },
      0.05,
    );
    tl.from(all("[data-tour-fade]"), { opacity: 0, y: 20, duration: 0.2 }, 0.45);
    return 0.65;
  }

  if (kind === "contact") {
    tl.from(all("[data-tour-cta]"), { opacity: 0, y: 40, scale: 0.9, stagger: 0.04, duration: 0.22 }, 0.06).from(
      all("[data-tour-fade]"),
      { opacity: 0, duration: 0.2 },
      0.15,
    );
    return 0.42;
  }

  return tl.duration();
}
