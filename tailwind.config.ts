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
        navy: "#0B1218",
        "navy-light": "#121C26",
        crimson: "#7A1C2B",
        "crimson-dark": "#5F1420",
        brass: "#B59457",
        "brass-light": "#D1B57D",
        ink: "#141619",
        steel: "#525B65",
        paper: "#F5F4F1",
        rule: "#E5E3DE",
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
