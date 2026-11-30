import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#07111f", 900: "#0b1728", 800: "#12243a" },
        electric: { 400: "#63a4ff", 500: "#347ff0", 600: "#2467d5" },
      },
      boxShadow: {
        panel: "0 18px 60px rgba(0,0,0,.18)",
      },
    },
  },
  plugins: [],
};

export default config;