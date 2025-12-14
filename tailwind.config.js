/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        'brand-blue': '#2BC0F9',
        'brand-pink': '#FC6076',
        'brand-dark': '#0F172A',
      },
      boxShadow: {
        soft: '0 25px 80px rgba(15, 23, 42, 0.08)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #2BC0F9, #FC6076)',
      },
    },
  },
  plugins: [],
}
