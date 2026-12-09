/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#181818",
        gray: "#2d2d2d",
        white: "#f5f5f5",
        yellow: "#ffe600",
      },
    },
  },
  plugins: [],
}

