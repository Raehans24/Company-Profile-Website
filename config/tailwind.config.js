/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "../index.html",
    "../src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode with class strategy
  theme: {
    extend: {
      colors: {
        'bjt-primary': '#1E40AF',      // Primary Blue from BJT logo
        'bjt-secondary': '#FCD34D',    // Secondary Yellow from lightning bolt
        'bjt-accent': '#3B82F6',       // Accent Blue for highlights
        'bjt-neutral': '#F8FAFC',      // Light backgrounds
        'bjt-gray': '#64748B',         // Secondary text
        'bjt-dark': '#1F2937',         // Primary text
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

