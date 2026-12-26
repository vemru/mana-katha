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
          "Noto Sans Devanagari",
          "Noto Sans Tamil",
          "Noto Sans Kannada",
          "Noto Sans Malayalam",
          "Noto Sans Bengali",
          "Noto Sans Gujarati",
          "Noto Sans Gurmukhi",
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
