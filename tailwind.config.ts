import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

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
        /* Fond des cartes et bandeaux */
        surface: v("c-surface"),
        /* Gris bleutés : l'échelle s'inverse en mode sombre */
        slate: Object.fromEntries(SLATE_SHADES.map((shade) => [shade, v(`slate-${shade}`)])),
        /* Texte et détails mis en avant : cyan du logo, foncé en clair, vif en sombre */
        accent: v("c-accent"),
        /* Boutons d'action : le cyan du logo, avec un texte bleu nuit (10:1) */
        cta: {
          DEFAULT: "#22D3EE",
          ink: "#04131A"
        },
        /* Cyan vif, uniquement sur fond toujours sombre */
        neon: "#22D3EE",
        /* Vert émeraude : succès, disponibilité */
        success: { DEFAULT: "#10B981", ink: "rgb(var(--c-success-ink) / <alpha-value>)" }
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
        /* Même police, élargie : c'est la voix des titres */
        display: [
          "var(--font-archivo), system-ui, sans-serif",
          { fontVariationSettings: '"wdth" var(--wdth-display)' }
        ]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(8,18,38,0.08)",
        lift: "0 24px 50px -16px rgba(2,8,23,0.45)",
        "card-photo": "0 30px 60px -20px rgba(2,8,23,0.45), 0 0 0 1px rgba(8,18,38,0.06)"
      },
      transitionTimingFunction: {
        /* Arrivée franche puis longue décélération : la courbe du site */
        site: "var(--ease-site)"
      },
      keyframes: {
        "wa-pulse": {
          "0%, 80%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.5)" },
          "90%": { boxShadow: "0 0 0 14px rgba(37,211,102,0)" }
        },
        /* Apparition en montant (textes et boutons du haut de page) */
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Arrivée de la photo par la droite */
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(48px) scale(0.96)" },
          "100%": { opacity: "1", transform: "none" }
        },
        /* Halo lumineux qui respire (secours de la scène 3D) */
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
        }
      },
      animation: {
        "wa-pulse": "wa-pulse 4s ease-out infinite",
        "fade-up": "fade-up 0.7s var(--ease-site) both",
        "slide-in-right": "slide-in-right 0.9s var(--ease-site) both",
        glow: "glow 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        "scroll-dot": "scroll-dot 1.8s ease-out infinite"
      }
    }
  },
  plugins: [
    /*
     * short: ordinateur à écran bas (portables 1366×768, 1280×720). On resserre
     * les pièces de l'accueil pour qu'elles tiennent à l'écran.
     * Déclaré ici et non dans « screens » : un écran en objet y désactive
     * toutes les variantes max-* (max-lg:, max-sm:…) sans erreur visible.
     * « :root & » : sans ce renfort, sm: et lg: sont écrits après et l'emportent.
     */
    plugin(({ addVariant }) => {
      addVariant("short", "@media (min-width: 768px) and (max-height: 820px) { :root & }");
    })
  ]
};

export default config;
