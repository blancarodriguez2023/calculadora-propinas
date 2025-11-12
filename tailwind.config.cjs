/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: "#F9DDE3",
          rose: "#F6BDC9",
          blue: "#DDEAF6",
          mint: "#DFF7EE",
          yellow: "#FFF4D9",
          graysoft: "#F5F6F8",
          text: "#334155"
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: [],
}
