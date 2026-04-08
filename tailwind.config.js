/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0faf4',
          100: '#d9f2e4',
          200: '#b3e5c9',
          300: '#7dd0a8',
          400: '#45b481',
          500: '#239960',
          600: '#1a7a4a',
          700: '#16623d',
          800: '#134e31',
          900: '#0f3f28',
        },
        gold: {
          400: '#f5c842',
          500: '#e8b30d',
          600: '#c99b00',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
