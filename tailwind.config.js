/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'github-green': {
          100: '#40c463',
          200: '#30a14e', 
          300: '#216e39',
          400: '#0d4429'
        }
      }
    },
  },
  plugins: [],
} 