/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        djolof: {
          green:      "#2d7a3a",
          "green-d":  "#1a5225",
          "green-l":  "#e8f5ea",
          gold:       "#c8962a",
          "gold-l":   "#fdf3e0",
          earth:      "#8b5e3c",
          "earth-l":  "#f5ede4",
          cream:      "#faf7f0",
          red:        "#c0392b",
        },
        wa: "#25d366",
        "wa-d": "#128c4e",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body:    ["'DM Sans'", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};