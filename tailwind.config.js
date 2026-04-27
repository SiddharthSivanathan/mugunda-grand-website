/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#1F3D2B',
          cream: '#F8F5F0',
          gold: '#D4A373',
          charcoal: '#2E2E2E',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 10px 40px -10px rgba(0, 0, 0, 0.15)',
        card: '0 4px 20px -5px rgba(0, 0, 0, 0.08)',
      },
      backgroundImage: {
        heroOverlay:
          'linear-gradient(180deg, rgba(31, 61, 43, 0.85) 0%, rgba(31, 61, 43, 0.6) 50%, rgba(31, 61, 43, 0.85) 100%)',
      },
    },
  },
  plugins: [],
}

