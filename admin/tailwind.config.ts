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
        charcoal: "#1c1f24",
        silver: {
          50: "#f5f7fa",
          100: "#e8ecf0",
          200: "#d5dce3",
          300: "#c9d1d9",
          400: "#9aa4b0",
          500: "#6b7580",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 8px 32px rgba(28, 31, 36, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
        "glass-sm": "0 4px 16px rgba(28, 31, 36, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
