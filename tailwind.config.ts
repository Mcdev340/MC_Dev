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
        background: "#050816",
        foreground: "#ffffff",
        primary: {
          DEFAULT: "#0f172a", // bleu nuit
          light: "#1e293b"
        },
        accent: {
          DEFAULT: "#4f46e5", // indigo
          soft: "#6366f1"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15,23,42,0.35)",
        "card-photo": "0 25px 50px -12px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)"
      }
    }
  },
  plugins: []
};

export default config;

