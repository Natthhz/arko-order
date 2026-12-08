/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "arko-brown": "#7B3F00",
        "arko-cream": "#FDFBF7",
        "status-bar-baru": "#D97706",
        "status-diproses": "#2563EB",
        "status-siap": "#16A34A",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      minHeight: {
        "touch-mobile": "48px",
        "touch-tablet": "64px",
      },
    },
  },
  plugins: [],
};