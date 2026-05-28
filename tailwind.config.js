/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0B1D33",
          900: "#0B1D33",
          800: "#12304f",
          700: "#174263"
        },
        gold: {
          500: "#C89A3E",
          400: "#d8b868",
          100: "#f4ecd6"
        },
        steel: {
          700: "#415164",
          500: "#6f7f91",
          200: "#d8dee6",
          100: "#eef2f6"
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Exo 2", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(7, 20, 36, 0.12)"
      }
    }
  },
  plugins: []
};
