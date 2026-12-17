/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#101116',
          900: '#171920',
          800: '#20212A',
          700: '#292D38',
          600: '#353B48',
        },
        arcane: {
          300: '#D8C9FF',
          400: '#A78BFA',
          500: '#9274E8',
          600: '#7658C7',
          700: '#59428F',
        },
        glow: '#D8D4E5',
        silver: '#D8D4E5',
        steel: '#8E9AAB',
        obsidian: '#101116',
        graphite: '#20212A',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(.2,.7,.2,1) both',
        'pulse-slow': 'pulseSlow 8s ease-in-out infinite',
        drift: 'drift 24s ease-in-out infinite alternate',
        shimmer: 'shimmer 7s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
        scan: 'scan 16s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.62' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '100%': { transform: 'translate3d(28px, -22px, 0) scale(1.08)' },
        },
        shimmer: {
          '0%, 100%': { backgroundPosition: '0% center' },
          '50%': { backgroundPosition: '100% center' },
        },
        scan: {
          '0%, 100%': { opacity: '0', transform: 'translateX(-8%) rotate(28deg)' },
          '50%': { opacity: '0.7', transform: 'translateX(8%) rotate(28deg)' },
        },
      },
    },
  },
  plugins: [],
};
