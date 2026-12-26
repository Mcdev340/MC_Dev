import type { Config } from "tailwindcss";

/** Couleur lue dans une variable CSS (« R G B »), qui change en mode sombre. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const SLATE_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const config: Config = {
  /* Mode sombre : classe « dark » posée sur <html> (voir lib/theme.ts) */
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      screens: {
        /* Ordinateur à écran bas (portables 1366×768, 1280×720) : on resserre
           les pièces de l'accueil pour qu'elles tiennent à l'écran. */
        short: { raw: "(min-width: 768px) and (max-height: 820px)" },
      },
      colors: {
        background: v("c-bg"),
        foreground: v("c-fg"),
        /* Fond des cartes et bandeaux */
        surface: v("c-surface"),
        primary: {
          DEFAULT: v("c-surface"),
          light: v("slate-50")
        },
        /* Gris : l'échelle s'inverse en mode sombre (textes clairs, bordures foncées) */
        slate: Object.fromEntries(SLATE_SHADES.map((shade) => [shade, v(`slate-${shade}`)])),
        /* Couleur de confiance (titres, liens, icônes) : indigo en clair, cyan en sombre */
        accent: v("c-accent"),
        /* Violet électrique : réservé aux boutons d'action */
        cta: {
          DEFAULT: "#7C3AED",
          dark: "#6D28D9",
          /* Texte posé sur le violet : blanc (5,7:1) */
          ink: "#FFFFFF",
          /* Violet pour du texte ou une icône : plus foncé en clair, plus vif
             en sombre, pour rester lisible (voir globals.css) */
          strong: v("c-cta-strong")
        },
        /* Vert émeraude : succès */
        success: "#10B981",
        /* Cyan néon : détails lumineux, mots mis en avant sur fond sombre */
        neon: "#22D3EE"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.08)",
        lift: "0 24px 50px -12px rgba(124,58,237,0.35)",
        neon: "0 0 0 1px rgba(34,211,238,0.25), 0 0 32px -4px rgba(34,211,238,0.45)",
        "card-photo": "0 25px 50px -12px rgba(15,23,42,0.18), 0 0 0 1px rgba(15,23,42,0.05)"
      },
      keyframes: {
        "wa-pulse": {
          "0%, 80%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.5)" },
          "90%": { boxShadow: "0 0 0 14px rgba(37,211,102,0)" }
        },
        /* Apparition en montant (textes et boutons du haut de page) */
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Arrivée en 3D : bascule depuis l'arrière */
        "flip-in": {
          "0%": { opacity: "0", transform: "perspective(900px) rotateX(-40deg) translateY(30px)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Arrivée de la photo par la droite */
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(48px) scale(0.96)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Apparition des petites cartes autour de la photo */
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "70%": { opacity: "1", transform: "scale(1.04)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Flottement léger et continu */
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        /* Halo lumineux qui respire */
        glow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.08)" }
        },
        /* Bandeau de technologies qui défile sans fin */
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        /* Indicateur « faites défiler » */
        "scroll-dot": {
          "0%": { opacity: "0", transform: "translateY(0)" },
          "30%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(12px)" }
        },
        /* Rotation lente des anneaux décoratifs */
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        }
      },
      animation: {
        "wa-pulse": "wa-pulse 4s ease-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "flip-in": "flip-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slide-in-right": "slide-in-right 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pop-in": "pop-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 5s ease-in-out infinite",
        glow: "glow 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "scroll-dot": "scroll-dot 1.8s ease-out infinite",
        "spin-slow": "spin-slow 24s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
