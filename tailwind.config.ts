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
        bg: "#0A0A0C",
        ink: "#F4F4F5",
        sub: "#9CA3AF",
        soft: "#131318",
        surface: "#16161C",
        line: "rgba(255,255,255,0.10)",
        accent: "#FF4E63",
        "accent-dark": "#E23A50",
      },
      fontFamily: {
        sans: [
          "Pretendard Variable",
          "Pretendard",
          "SUIT",
          "Noto Sans KR",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tightest: "-0.02em",
      },
      maxWidth: {
        content: "1440px",
      },
      borderRadius: {
        card: "2rem", // 32px
        img: "1.75rem", // 28px
      },
      fontSize: {
        hero: ["clamp(2.75rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        section: ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        subtitle: ["clamp(1.35rem, 2vw, 1.625rem)", { lineHeight: "1.4", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
