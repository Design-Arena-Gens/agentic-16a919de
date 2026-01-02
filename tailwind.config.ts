import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "nimbus-blue": {
          50: "#f2f7ff",
          100: "#e6efff",
          200: "#c0d8ff",
          300: "#99c0ff",
          400: "#4d91ff",
          500: "#0062ff",
          600: "#0054d9",
          700: "#0044b3",
          800: "#00338c",
          900: "#00286f"
        },
        "nimbus-slate": "#1f2937"
      },
      boxShadow: {
        soft: "0 12px 40px -18px rgba(10, 40, 100, 0.25)"
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
