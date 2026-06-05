import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand — "Ledger Ink + Signal"
        ink: {
          DEFAULT: "#0F1A17", // near-black evergreen-tinted
          900: "#0F1A17",
          800: "#16241F",
          700: "#1E322B",
        },
        forest: {
          DEFAULT: "#0B5D4E", // deep evergreen — primary brand
          600: "#0B5D4E",
          500: "#0E7460",
          400: "#1B8E76",
          300: "#3FAE96",
          50: "#E7F3EF",
        },
        lime: {
          DEFAULT: "#C7F25B", // electric lime — energy / CTA accent
          500: "#C7F25B",
          400: "#D2F576",
          300: "#E0F8A0",
        },
        sand: {
          DEFAULT: "#F3EFE6", // warm light surface
          200: "#EFE9DC",
          300: "#E4DCC9",
        },
        canvas: "#FBFAF7", // warm off-white page background
        paper: "#FFFFFF",
        // Semantic financial signals
        up: "#15B07B", // positive / inflow
        down: "#E5563F", // negative / burn
        warn: "#E8A13A", // caution
        info: "#3B6FE0", // neutral data
        hairline: "#E7E2D6", // warm 1px borders on light
        "hairline-dark": "#26352F", // borders on dark surfaces
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,26,23,0.04), 0 8px 24px -12px rgba(15,26,23,0.12)",
        "card-lg": "0 2px 4px rgba(15,26,23,0.05), 0 24px 48px -24px rgba(15,26,23,0.22)",
        rail: "0 24px 60px -20px rgba(11,93,78,0.45)",
        pop: "0 12px 32px -8px rgba(15,26,23,0.18)",
      },
      backgroundImage: {
        "grid-ink":
          "linear-gradient(to right, rgba(15,26,23,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,26,23,0.035) 1px, transparent 1px)",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite",
        "fade-up": "fade-up 0.5s ease-out both",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
