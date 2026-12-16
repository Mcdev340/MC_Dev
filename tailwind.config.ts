import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF7",
        foreground: "#0F172A",
        primary: {
          DEFAULT: "#ffffff",
          light: "#f8fafc"
        },
        /* Bleu nuit : confiance (titres, liens, icônes) */
        accent: {
          DEFAULT: "#1E3A8A",
          soft: "#3B82F6"
        },
        /* Orange soleil : réservé aux boutons d'action */
        cta: {
          DEFAULT: "#F97316",
          dark: "#EA580C"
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
        }
      },
      animation: {
        "wa-pulse": "wa-pulse 4s ease-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
