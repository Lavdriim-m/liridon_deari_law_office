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
        bone: {
          50: "#F7F3E7",
          100: "#F1EDDE",
          200: "#ECE6D5",
          300: "#DDD4BE",
          400: "#C6BBA1",
        },
        ink: {
          950: "#06091B",
          900: "#0B1022",
          800: "#121732",
          700: "#1A2042",
          600: "#2B3360",
        },
        gold: {
          50: "#F4E8CC",
          100: "#E6CF95",
          200: "#D3B06D",
          300: "#C8A15B",
          400: "#A98444",
          500: "#7F5F2E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        caps: "0.2em",
        capsWide: "0.28em",
      },
      transitionTimingFunction: {
        quill: "cubic-bezier(0.19, 1, 0.22, 1)",
        unquill: "cubic-bezier(0.32, 0, 0.67, 0)",
      },
      maxWidth: {
        edition: "1440px",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};

export default config;
