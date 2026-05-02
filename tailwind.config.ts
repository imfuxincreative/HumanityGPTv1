import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#080810",
        "bg-card": "#0e0e1c",
        "bg-input": "#0b0b16",
        "border-base": "#1a1a28",
        "text-primary": "#e8e8e0",
        "text-muted": "#4a4a60",
        "accent-gold": "#c9a84c",
        critical: "#ff2d55",
        high: "#ff6b35",
        medium: "#ffd60a",
        safe: "#30d158",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
