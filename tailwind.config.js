/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#0a0612',
          900: '#120b1e',
          800: '#1b1130',
          700: '#261843',
          600: '#332258',
        },
        arcane: {
          300: '#c4a5f5',
          400: '#a678f0',
          500: '#8b5cf6',
          600: '#7239e0',
          700: '#5b21b6',
        },
        glow: '#e9d5ff',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out both',
        'pulse-slow': 'pulseSlow 6s ease-in-out infinite',
        drift: 'drift 18s ease-in-out infinite alternate',
        shimmer: 'shimmer 3s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
        scan: 'scan 10s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        drift: {
          '0%': { transform: 'translate(0, 0) scale(1)' },
          '100%': { transform: 'translate(60px, -40px) scale(1.15)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        scan: {
          '0%, 100%': { opacity: '0', transform: 'translateX(-12%) rotate(28deg)' },
          '50%': { opacity: '1', transform: 'translateX(12%) rotate(28deg)' },
        },
      },
    },
  },
  plugins: [],
};
