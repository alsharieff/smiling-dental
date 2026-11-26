/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dental: {
          50: "#f0faf5",
          100: "#d6f4e5",
          200: "#a7e9c8",
          mint: "#c3ead9",
          500: "#2a7a56",
          600: "#1f5e40",
          700: "#174d33",
          dark: "#0f1f17",
          bg: "#fafcfb",
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
