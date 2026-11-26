import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          DEFAULT: "#0a0907",
          900: "#070605",
          800: "#0f0d0b",
          700: "#16130f",
          600: "#1f1a15",
        },
        ivory: "#f3ece0",
        mist: "#a39a8c",
        dim: "#6d665c",
        ember: {
          DEFAULT: "#ff7a3d",
          soft: "#ff9a62",
          deep: "#e2531c",
        },
        gold: "#f2b56b",
        teal: "#4fd1c5",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-4%, 3%)" },
          "40%": { transform: "translate(3%, -5%)" },
          "60%": { transform: "translate(-6%, -2%)" },
          "80%": { transform: "translate(5%, 4%)" },
        },
        scrollcue: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
        grain: "grain 0.9s steps(4) infinite",
        scrollcue: "scrollcue 2.4s cubic-bezier(0.65,0,0.35,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
