import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#18283D",
        navyDeep: "#101C2E",
        olive: "#727D58",
        oliveDeep: "#5A6444",
        cream: "#F5F2E8",
        clay: "#B88C76",
        sage: "#DCE3D4",
        warmwhite: "#FDFCFA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Barlow Condensed", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
