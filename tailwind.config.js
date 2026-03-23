/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#96EA63',
          dark: '#7AD04F',
          light: '#B5F08A',
        },
        secondary: {
          DEFAULT: '#00cc99',
          dark: '#00a380',
        },
        background: '#07070A',
        surface: '#0F0F12',
        'surface-light': '#1A1A1F',
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
}
