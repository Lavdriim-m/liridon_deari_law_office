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
        // Parchment / ground tones
        parchment: {
          50: "#FBF7EC",
          100: "#F5EFE1",
          200: "#EDE4CF",
          300: "#E0D4B6",
        },
        // Deep navy (from logo shield)
        ink: {
          950: "#0C132A",
          900: "#141E3C",
          800: "#1D2A52",
          700: "#2A3966",
        },
        // Antique gold (from logo)
        brass: {
          50: "#F3E9CE",
          100: "#E4D29A",
          200: "#D1B570",
          300: "#B6894A",
          400: "#956E35",
          500: "#73521F",
        },
        // Warm black
        oak: {
          900: "#14110E",
          800: "#1F1B16",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        caps: "0.18em",
        wider: "0.14em",
      },
      transitionTimingFunction: {
        quill: "cubic-bezier(0.19, 1, 0.22, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
