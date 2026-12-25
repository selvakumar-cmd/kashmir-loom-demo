import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0F1923",
        "navy-light": "#172534",
        crimson: "#8B1E2D",
        "crimson-dark": "#6E1522",
        brass: "#9E7C41",
        ink: "#181C20",
        steel: "#4A5562",
        paper: "#F6F7F8",
        rule: "#DDE2E7",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
