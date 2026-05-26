/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        sarthi: {
          900: "#06141B",
          800: "#11212D",
          700: "#253745",
          600: "#4A5C6A",
          400: "#9BA8AB",
          200: "#CCD0CF",
        },
      },
    },
  },

  plugins: [],
};