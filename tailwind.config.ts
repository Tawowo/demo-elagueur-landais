import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        creme: "#FAFAF8",
        foret: "#2D5016",
        "foret-fonce": "#22400F",
        securite: "#E8670A",
        "securite-fonce": "#C55608",
        anthracite: "#1C1C1C",
        "vert-clair": "#F0F4EC",
      },
      fontFamily: {
        title: ["var(--font-montserrat)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      keyframes: {
        "pulse-orange": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(232, 103, 10, 0.55)" },
          "70%": { boxShadow: "0 0 0 14px rgba(232, 103, 10, 0)" },
        },
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "1" },
          "50%": { transform: "translateY(8px)", opacity: "0.4" },
        },
      },
      animation: {
        "pulse-orange": "pulse-orange 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scroll-hint": "scroll-hint 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
