import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a0a0b",
          soft: "#121214",
          card: "#16161a",
          line: "#26262c",
        },
        volt: {
          DEFAULT: "#ccff00",
          dim: "#a6cf00",
          glow: "#e4ff5c",
        },
        bone: "#f4f4f0",
        muted: "#8a8a92",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        ar: ["var(--font-ar)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        volt: "0 0 0 1px rgba(204,255,0,0.3), 0 8px 40px -8px rgba(204,255,0,0.35)",
        card: "0 24px 60px -24px rgba(0,0,0,0.8)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rtl": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-rtl": "marquee-rtl 28s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
        "scale-in": "scale-in 0.4s cubic-bezier(0.22,1,0.36,1) both",
        shine: "shine 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
