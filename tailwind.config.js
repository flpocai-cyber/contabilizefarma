/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#000b14',
          800: '#001324',
          700: '#001a33',
        },
        gold: {
          500: '#e5a93b',
          600: '#cca02a',
        },
        ice: {
          blue: '#88a9c3',
        },
        accent: {
          green: '#10b981', // green detail as requested
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
