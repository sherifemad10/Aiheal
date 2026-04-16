/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#f1f5fa',
        primary: {
          DEFAULT: '#3d5c82', // Deep bluish
          light: '#728eae', 
          dark: '#1e3352'     // Dark section color
        },
        accent: {
          DEFAULT: '#1c345a'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
      }
    },
  },
  plugins: [],
}
