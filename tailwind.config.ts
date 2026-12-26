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
        paper: "#F3F0E8",
        ink: "#1C1915",
        mute: "#3A342C",
        rule: "#D4CDC0",
        pine: "#234840",
        "pine-soft": "#E3EBE7",
        stop: "#7A2E2A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: [
          "var(--font-sans)",
          "Noto Sans",
          "var(--font-telugu)",
          "Noto Sans Telugu",
          "var(--font-devanagari)",
          "Noto Sans Devanagari",
          "var(--font-tamil)",
          "Noto Sans Tamil",
          "var(--font-kannada)",
          "Noto Sans Kannada",
          "var(--font-malayalam)",
          "Noto Sans Malayalam",
          "var(--font-bengali)",
          "Noto Sans Bengali",
          "var(--font-gujarati)",
          "Noto Sans Gujarati",
          "var(--font-gurmukhi)",
          "Noto Sans Gurmukhi",
          "var(--font-oriya)",
          "Noto Sans Oriya",
          "sans-serif",
        ],
      },
      minHeight: {
        tap: "3.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
