import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fcfaf8',  // Cream
          100: '#f7f1f3', // Pale Pink
          200: '#ebd9de', // Dusty Rose light
          300: '#dbeadd', // Mint Green
          400: '#b4cfb8', // Sage
          500: '#c2929e', // Dusty Rose
          600: '#a36d7a',
          700: '#415e4a', // Dark Green
          800: '#2b3e31',
          900: '#152019',
        },
      },
      borderRadius: {
        custom: '1rem 2rem 1rem 0.5rem', // radio asimétrico
      },
      boxShadow: {
        irregular: '0.25rem 0.375rem 0 -0.125rem rgba(0,0,0,0.08), 0.5rem 0.75rem 0 -0.25rem rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
} satisfies Config
