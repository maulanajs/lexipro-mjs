/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          blue: '#4A89FF',
          purple: '#8A2BE2',
        },
        secondary: {
          gray: '#F5F5F5',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
} 