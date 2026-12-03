/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // پالت روشن: کرم / قهوه‌ای / طلایی
        cream: {
          50: '#FDFBF7',
          100: '#F8F2E7',
          200: '#F0E6D2',
          300: '#E5D3B3',
        },
        brown: {
          400: '#A97C50',
          500: '#8B5E3C',
          600: '#6B4226',
          700: '#4E2F1B',
          800: '#3A2313',
        },
        gold: {
          300: '#E8C97A',
          400: '#D4AF37',
          500: '#C9A227',
          600: '#B08A1E',
        },
        // پالت تیره: مشکی + قهوه‌ای تیره + طلایی
        navy: {
          DEFAULT: '#0B0A09',
          light: '#1B140E',
          dark: '#060505',
        },
        silver: {
          200: '#F3EEE6',
          300: '#E7DFD2',
          400: '#C9BFAF',
          500: '#A89D8B',
        },
        primary: '#C9A227',
        'primary-dark': '#D4AF37',
        secondary: '#6B4226',
        accent: '#F8F2E7',
        dark: '#0B0A09',
      },
      fontFamily: {
        sans: ['var(--font-v-latin)', 'var(--font-v-arabic)', 'var(--font-v-latinext)', 'Vazirmatn', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #C9A227 50%, #B08A1E 100%)',
        'metallic-dark': 'linear-gradient(135deg, #0B0A09 0%, #1B140E 55%, #2E1F13 100%)',
        'hero-gradient': 'linear-gradient(135deg, #4E2F1B 0%, #8B5E3C 40%, #C9A227 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212,175,55,0.35)',
      },
      keyframes: {
        blinkGlow: {
          '0%, 100%': { opacity: '1', textShadow: '0 0 8px rgba(212,175,55,0.6)' },
          '50%': { opacity: '0.55', textShadow: '0 0 2px rgba(212,175,55,0.1)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'blink-glow': 'blinkGlow 1.8s ease-in-out infinite',
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) both',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}