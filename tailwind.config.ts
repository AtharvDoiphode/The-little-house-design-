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
        cream: "#F5F2EB",
        ivory: "#EDE8DC",
        forest: "#23462E",
        sage: "#5E7C60",
        caramel: "#9C6B3B",
        ink: "#1C2B21",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        poster: ["var(--font-poster)", "var(--font-jakarta)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
