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
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#0a0a0b",
        void: "#060608",
        steel: {
          50:  "#f0f2f5",
          100: "#d8dde4",
          200: "#b0bac6",
          300: "#8894a3",
          400: "#606e7e",
          500: "#3e4a58",
          600: "#2a333f",
          700: "#1a2028",
          800: "#10151b",
          900: "#080b0f",
        },
        chrome: {
          light:  "#e8ecf0",
          mid:    "#b8c0c9",
          dark:   "#6b7580",
          bright: "#f5f7fa",
        },
      },
      backgroundImage: {
        "metal-dark":
          "linear-gradient(135deg, #0a0a0b 0%, #111317 40%, #0d1017 100%)",
        "metal-card":
          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        "chrome-shine":
          "linear-gradient(135deg, #ffffff 0%, #c8d0d9 30%, #6b7580 60%, #d0d7e0 80%, #ffffff 100%)",
        "silver-btn":
          "linear-gradient(135deg, #2a2f38 0%, #1a1f28 50%, #2e3440 100%)",
      },
      boxShadow: {
        "metal":    "0 8px 32px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.08) inset",
        "metal-lg": "0 20px 60px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.1) inset",
        "glow-sm":  "0 0 20px rgba(180,190,200,0.12)",
        "glow":     "0 0 40px rgba(180,190,200,0.18)",
        "glow-lg":  "0 0 80px rgba(180,190,200,0.22)",
      },
      keyframes: {
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-14px)" },
        },
        pulse_ring: {
          "0%":   { transform: "scale(1)",   opacity: "0.6" },
          "100%": { transform: "scale(1.55)", opacity: "0" },
        },
        orb_drift: {
          "0%,100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%":     { transform: "translate(40px, -30px) scale(1.05)" },
          "66%":     { transform: "translate(-25px, 20px) scale(0.96)" },
        },
      },
      animation: {
        shimmer:    "shimmer 3s linear infinite",
        float:      "float 6s ease-in-out infinite",
        pulse_ring: "pulse_ring 2s ease-out infinite",
        orb1:       "orb_drift 18s ease-in-out infinite",
        orb2:       "orb_drift 24s ease-in-out infinite reverse",
        orb3:       "orb_drift 20s ease-in-out infinite 4s",
      },
    },
  },
  plugins: [],
};

export default config;
