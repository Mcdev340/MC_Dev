"use client";

import { useEffect, useRef } from "react";

/**
 * Fond animé de tout le site, en couches superposées (de l'arrière vers l'avant) :
 * aurore bleu nuit qui dérive, grille fine, constellation de particules reliées
 * (réagit à la souris, au clic et au défilement), halo qui révèle la grille
 * sous le curseur, étoiles filantes, grain et vignette.
 *
 * Tout est décoratif (aria-hidden, pointer-events: none). L'animation se met
 * en pause quand l'onglet est caché ; si l'utilisateur demande moins
 * d'animations, la constellation est dessinée une fois, fixe.
 */

type Particle = {
  x: number;
  y: number;
  /** Vitesse de croisière, vers laquelle la vitesse revient après une poussée. */
  bx: number;
  by: number;
  vx: number;
  vy: number;
  /** Profondeur 0,35 – 1 : les particules proches sont plus grosses, plus vives et bougent plus au défilement. */
  z: number;
  violet: boolean;
};

type Ripple = { x: number; y: number; r: number; life: number };

const LINK_DISTANCE = 120;
const POINTER_DISTANCE = 190;
const REPEL_RADIUS = 120;
const MAX_DPR = 1.5;

const SHOOTING_STARS = [
  { top: "12%", left: "78%", delay: "1s" },
  { top: "28%", left: "95%", delay: "5.5s" },
  { top: "6%", left: "55%", delay: "10s" },
];

function particleCount(width: number, height: number): number {
  // Peu nombreuses : le fond accompagne le texte, il ne le concurrence pas
  return Math.round(Math.min(64, Math.max(22, (width * height) / 24000)));
}

function createParticle(width: number, height: number): Particle {
  const z = 0.35 + Math.random() * 0.65;
  const speed = 0.12 + Math.random() * 0.22;
  const angle = Math.random() * Math.PI * 2;
  const bx = Math.cos(angle) * speed * z;
  const by = Math.sin(angle) * speed * z;
  return { x: Math.random() * width, y: Math.random() * height, bx, by, vx: bx, vy: by, z, violet: Math.random() < 0.45 };
}

export function SiteBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !ctx) return;

    const html = document.documentElement;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;
    let dark = html.classList.contains("dark");

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let frame = 0;
    let varsQueued = false;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = particleCount(width, height);
      if (particles.length > count) particles.length = count;
      while (particles.length < count) particles.push(createParticle(width, height));
    }

    function step() {
      for (const p of particles) {
        // Poussée loin du curseur
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < REPEL_RADIUS) {
            const force = (1 - dist / REPEL_RADIUS) * 0.35;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
        // Retour progressif à la vitesse de croisière
        p.vx = p.vx * 0.95 + p.bx * 0.05;
        p.vy = p.vy * 0.95 + p.by * 0.05;
        p.x += p.vx;
        p.y += p.vy;
        // Bords : on réapparaît de l'autre côté
        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.r += 7;
        ripple.life -= 0.022;
        if (ripple.life <= 0) ripples.splice(i, 1);
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const lineRgb = dark ? "103, 232, 249" : "14, 116, 144";
      const lineAlpha = dark ? 0.18 : 0.14;

      // Liens entre particules proches
      ctx!.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DISTANCE * LINK_DISTANCE) continue;
          const alpha = (1 - Math.sqrt(d2) / LINK_DISTANCE) * lineAlpha * Math.min(a.z, b.z);
          ctx!.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
      }

      // Liens vers le curseur
      if (pointer.active) {
        for (const p of particles) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist > POINTER_DISTANCE) continue;
          const alpha = (1 - dist / POINTER_DISTANCE) * (dark ? 0.55 : 0.35);
          ctx!.strokeStyle = dark ? `rgba(34, 211, 238, ${alpha})` : `rgba(8, 145, 178, ${alpha})`;
          ctx!.beginPath();
          ctx!.moveTo(p.x, p.y);
          ctx!.lineTo(pointer.x, pointer.y);
          ctx!.stroke();
        }
      }

      // Particules : halo doux + cœur lumineux
      for (const p of particles) {
        const radius = 0.7 + p.z * 1.5;
        const rgb = p.violet ? (dark ? "196, 181, 253" : "124, 58, 237") : dark ? "165, 243, 252" : "8, 145, 178";
        ctx!.fillStyle = `rgba(${rgb}, ${0.1 * p.z})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, radius * 3.2, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${rgb}, ${(dark ? 0.2 : 0.18) + p.z * 0.35})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Onde de choc des clics
      for (const ripple of ripples) {
        ctx!.strokeStyle = dark ? `rgba(34, 211, 238, ${ripple.life * 0.6})` : `rgba(14, 116, 144, ${ripple.life * 0.45})`;
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.arc(ripple.x, ripple.y, ripple.r, 0, Math.PI * 2);
        ctx!.stroke();
      }
    }

    function loop() {
      step();
      draw();
      frame = requestAnimationFrame(loop);
    }

    function start() {
      cancelAnimationFrame(frame);
      if (reduced || document.hidden) {
        draw();
        return;
      }
      frame = requestAnimationFrame(loop);
    }

    // Position du curseur et défilement, transmis au CSS une fois par image
    function queueVars() {
      if (varsQueued) return;
      varsQueued = true;
      requestAnimationFrame(() => {
        varsQueued = false;
        root!.style.setProperty("--mx", `${pointer.x}px`);
        root!.style.setProperty("--my", `${pointer.y}px`);
        root!.style.setProperty("--sy", String(window.scrollY));
      });
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!pointer.active) {
        pointer.active = true;
        root!.classList.add("has-pointer");
      }
      queueVars();
    }

    function onPointerLeave() {
      pointer.active = false;
      root!.classList.remove("has-pointer");
    }

    function onPointerDown(event: PointerEvent) {
      if (reduced) return;
      ripples.push({ x: event.clientX, y: event.clientY, r: 0, life: 1 });
      // Les particules autour du clic sont projetées vers l'extérieur
      for (const p of particles) {
        const dx = p.x - event.clientX;
        const dy = p.y - event.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 260) {
          const force = (1 - dist / 260) * 6;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
    }

    function onScroll() {
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      // Effet de profondeur : les particules proches glissent plus vite
      if (!reduced) for (const p of particles) p.y -= delta * 0.12 * p.z;
      queueVars();
    }

    function onVisibility() {
      start();
    }

    function onMotionChange() {
      reduced = motionQuery.matches;
      start();
    }

    // Suit le passage clair / sombre
    const themeObserver = new MutationObserver(() => {
      dark = html.classList.contains("dark");
      if (reduced) draw();
    });
    themeObserver.observe(html, { attributes: true, attributeFilter: ["class"] });

    resize();
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={rootRef} className="site-bg" aria-hidden>
      <div className="site-bg__aurora">
        <span className="aurora-blob aurora-blob--violet" />
        <span className="aurora-blob aurora-blob--cyan" />
        <span className="aurora-blob aurora-blob--blue" />
      </div>
      <div className="site-bg__grid" />
      <canvas ref={canvasRef} className="site-bg__canvas" />
      <div className="site-bg__spot" />
      {SHOOTING_STARS.map((star) => (
        <span
          key={star.delay}
          className="shooting-star"
          style={{ top: star.top, left: star.left, animationDelay: star.delay }}
        />
      ))}
      <div className="site-bg__grain" />
      <div className="site-bg__vignette" />
    </div>
  );
}
