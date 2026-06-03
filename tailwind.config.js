/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red': {
          600: '#dc2626',
          700: '#b91c1c',
        }
      },
      backdropBlur: {
        'sm': '4px',
        'md': '10px',
        'lg': '20px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(220, 38, 38, 0.5)',
        'glow-lg': '0 0 30px rgba(220, 38, 38, 0.8)',
      }
    },
  },
  plugins: [],
}