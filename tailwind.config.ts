import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        panel: "#111114",
        panel2: "#16161A",
        line: "#26262C",
        ivory: "#F1E9D2",
        cream: "#EFE6CB",
        muted: "#8A8A93",
        dim: "#5C5C63",
        accent: "#D9C79A",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      letterSpacing: {
        wider2: "0.18em",
        wider3: "0.28em",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at center, rgba(241,233,210,0.06), rgba(0,0,0,0) 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
