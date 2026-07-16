/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f6f8",
          100: "#e4e8ec",
          200: "#c7d0d8",
          300: "#9fadb9",
          400: "#6d8093",
          500: "#4d5f70",
          600: "#3a4a59",
          700: "#2c3947",
          800: "#1c2530",
          900: "#12181f",
          950: "#0a0e13",
        },
        ember: {
          50: "#fff3ed",
          100: "#ffe3d3",
          200: "#ffc3a6",
          300: "#ff9a6e",
          400: "#ff6f3c",
          500: "#f8501c",
          600: "#e33b10",
          700: "#bc2a0e",
          800: "#962413",
          900: "#7a2013",
          950: "#420d07",
        },
        gold: {
          50: "#fdf9ec",
          100: "#f9eec8",
          300: "#eecd7c",
          400: "#e3b750",
          500: "#c9992e",
          600: "#a97722",
          700: "#8a5c1f",
        },
        paper: "#faf8f4",
        parchment: "#f2ede2",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,24,31,0.04), 0 8px 24px -8px rgba(18,24,31,0.12)",
        "card-hover": "0 4px 12px rgba(18,24,31,0.08), 0 24px 48px -12px rgba(18,24,31,0.22)",
        ticket: "0 2px 4px rgba(18,24,31,0.06), 0 12px 32px -10px rgba(18,24,31,0.18)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "ticket-tear": {
          "0%": { transform: "scaleY(0)", opacity: 0 },
          "100%": { transform: "scaleY(1)", opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};
