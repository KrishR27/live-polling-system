/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          400: '#7765DA', 
          500: '#5767D0', 
          600: '#4F0DCE', 
        },
        gray: {
          light: '#F2F2F2', 
          medium: '#6E6E6E', 
          dark: '#373737', 
        }
      },
      fontFamily: {
        // This makes Sora the default font for the entire app
        sans: ['Sora', 'sans-serif'], 
      }
    },
  },
  plugins: [],
}