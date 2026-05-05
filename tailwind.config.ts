import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2e7d32",
        "primary-dark": "#1b5e20",
        gold: "#ffd700",
        "gold-dark": "#ffc107",
      },
    },
  },
  plugins: [],
};

export default config;
