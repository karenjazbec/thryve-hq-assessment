import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "var(--ivory)",
        "ivory-soft": "var(--ivory-soft)",
        sand: "var(--sand)",
        paper: "var(--paper)",
        ink: "var(--ink)",
        "brown-deep": "var(--brown-deep)",
        brown: "var(--brown)",
        "brown-soft": "var(--brown-soft)",
        clay: "var(--clay)",
        "clay-dark": "var(--clay-dark)",
        stone: "var(--stone)",
        muted: "var(--muted)",
        line: "var(--line)",
        white: "var(--paper)",
        black: "var(--ink)",
        forest: "var(--brown-deep)",
        moss: "var(--brown-soft)",
        sage: "var(--stone)",
        mist: "var(--sand)",
        cream: "var(--ivory)",
        copper: "var(--clay-dark)",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "Arial", "Helvetica", "sans-serif"],
        display: ["var(--font-cormorant)", "Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -34px rgba(51, 37, 31, 0.32)",
      },
    },
  },
  plugins: [],
};

export default config;
