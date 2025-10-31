/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#4F46E5",
        "background-light": "#F3F4F6",
        "background-dark": "#111827",
        "card-light": "#FFFFFF",
        "card-dark": "#1F2937",
        "text-light": "#111827",
        "text-dark": "#F9FAFB",
        "subtext-light": "#6B7280",
        "subtext-dark": "#9CA3AF",
        "border-light": "#E5E7EB",
        "border-dark": "#374151",
        // Кастомные цвета из памяти
        "brand-yellow": "#FAC638",
        "brand-green": "#019863",
        "brand-black": "#0D1C0D",
      },
      fontFamily: {
        display: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      transitionProperty: {
        height: "height",
        "max-height": "max-height",
        opacity: "opacity",
      },
    },
  },
  plugins: [],
}
