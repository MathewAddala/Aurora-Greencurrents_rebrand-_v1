/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        'card': 'rgba(28, 28, 28, 0.5)',
        'card-border': 'rgba(255, 255, 255, 0.1)',
        'glow': 'rgba(0, 255, 255, 0.2)',
        primary: '#00f6ff',
        secondary: '#ffffff',
        'text-primary': '#e5e5e5',
        'text-secondary': '#a3a3a3',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        'xl': '20px',
      },
      boxShadow: {
        'glow-sm': '0 0 8px 0px rgba(0, 246, 255, 0.4)',
        'glow-md': '0 0 12px 2px rgba(0, 246, 255, 0.5)',
      }
    },
  },
  plugins: [],
}
