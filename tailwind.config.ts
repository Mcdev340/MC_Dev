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
        background: "#161A2B",
        foreground: "#ffffff",
        primary: {
          DEFAULT: "#1E293B",
          light: "#1D2331"
        },
        accent: {
          DEFAULT: "#1E4ED8",
          soft: "#60A5FA"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(22,26,43,0.35)",
        "card-photo": "0 25px 50px -12px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)"
      }
    }
  },
  plugins: []
};

export default config;

