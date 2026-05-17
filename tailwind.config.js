/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4a9b7f",
        "primary-hover": "#3a7b64",
        "primary-container": "#cce8de",
        "on-primary": "#FFFFFF",
        "on-primary-container": "#002116",
        surface: "#ffffff",
        "on-surface": "#191c1b",
        "surface-variant": "#dce5e0",
        "on-surface-variant": "#404945",
        "outline-variant": "#bfc9c4",
        "surface-container": "#f4fbfa",
        "surface-container-high": "#e8f0ee",
        secondary: "#4A6289",
        "secondary-container": "#D1E4FF",
        "on-secondary-container": "#001D36",
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },
      fontFamily: {
        headline: ["Public Sans", "sans-serif"],
        display: ["Public Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Public Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};