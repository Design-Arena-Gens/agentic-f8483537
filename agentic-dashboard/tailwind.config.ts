import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          500: "#00bcd4",
          700: "#0086a8"
        },
        sapphire: {
          500: "#1e3a8a",
          600: "#13286b"
        },
        mint: {
          400: "#3dd9b6",
          500: "#2bbb9a"
        },
        silver: {
          200: "#d1d5db",
          300: "#c4c9d4"
        }
      },
      backgroundImage: {
        "gradient-glass":
          "linear-gradient(145deg, rgba(0,188,212,0.9), rgba(59,130,246,0.65))",
        "gradient-mesh":
          "radial-gradient(circle at 20% 20%, rgba(0,188,212,0.55), transparent 55%), radial-gradient(circle at 80% 20%, rgba(59,130,246,0.45), transparent 55%), radial-gradient(circle at 50% 80%, rgba(45,212,191,0.4), transparent 60%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(0,188,212,0.85) 0%, rgba(59,130,246,0.75) 35%, rgba(45,212,191,0.65) 100%)"
      },
      boxShadow: {
        glass: "0 20px 45px rgba(15,118,209,0.25)",
        neon: "0 0 25px rgba(59,130,246,0.45)"
      },
      blur: {
        xs: "2px"
      }
    }
  },
  plugins: []
};

export default config;
