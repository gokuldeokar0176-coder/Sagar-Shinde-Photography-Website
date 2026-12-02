/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FAF6EB',
          100: '#F5ECD3',
          200: '#ECD6A5',
          300: '#E2C076',
          400: '#D9AB48',
          500: '#D4AF37', // Imperial luxury gold
          600: '#B89327',
          700: '#92721C',
          800: '#6E5416',
          900: '#4C3911',
          champagne: '#F7E7CE',
          bronze: '#AA771C'
        },
        dark: {
          950: '#050505',
          900: '#0A0A0A',
          850: '#121212',
          800: '#1A1A1A',
          700: '#2A2A2A',
          600: '#3D3D3D'
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif']
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #FFF3B0 50%, #AA771C 100%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent)',
        'dark-radial': 'radial-gradient(circle at 50% 20%, rgba(212, 175, 55, 0.08) 0%, rgba(10, 10, 10, 0) 70%)',
        'luxury-card': 'linear-gradient(180deg, rgba(26, 26, 26, 0.8) 0%, rgba(12, 12, 12, 0.95) 100%)'
      },
      boxShadow: {
        'gold-sm': '0 2px 10px rgba(212, 175, 55, 0.15)',
        'gold-md': '0 4px 20px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 10px 35px rgba(212, 175, 55, 0.35)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-in-out',
        'pulse-subtle': 'pulseSubtle 3s infinite ease-in-out',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}
