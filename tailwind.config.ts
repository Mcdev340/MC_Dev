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
      colors: {
        background: v("c-bg"),
        foreground: v("c-fg"),
        /* Fond des cartes et bandeaux (blanc en clair, bleu ardoise en sombre) */
        surface: v("c-surface"),
        primary: {
          DEFAULT: v("c-surface"),
          light: v("slate-50")
        },
        /* Gris : l'échelle s'inverse en mode sombre (textes clairs, bordures foncées) */
        slate: Object.fromEntries(SLATE_SHADES.map((shade) => [shade, v(`slate-${shade}`)])),
        /* Bleu nuit : confiance (titres, liens, icônes) ; bleu clair en mode sombre */
        accent: v("c-accent"),
        /* Orange soleil : réservé aux boutons d'action */
        cta: {
          DEFAULT: "#F97316",
          dark: "#EA580C",
          /* Texte posé sur l'orange : bleu nuit fixe, il ne s'inverse pas en
             mode sombre (6,4:1 ; le blanc n'atteignait que 2,8:1) */
          ink: "#0F172A",
          /* Orange pour du texte ou une icône sur fond clair ou sombre : plus
             foncé en mode clair pour rester lisible (voir globals.css) */
          strong: v("c-cta-strong")
        },
        /* Vert émeraude : croissance, succès */
        success: "#10B981",
        /* Jaune doré : badges, détails */
        gold: "#FBBF24"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.08)",
        lift: "0 24px 50px -12px rgba(30,58,138,0.25)",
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
        /* Halo lumineux qui respire derrière la photo */
        glow: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.08)" }
        }
      },
      animation: {
        "wa-pulse": "wa-pulse 4s ease-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slide-in-right": "slide-in-right 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pop-in": "pop-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 5s ease-in-out infinite",
        glow: "glow 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
