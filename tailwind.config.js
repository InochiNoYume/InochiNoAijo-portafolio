/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        night: { 950: '#0B0E14', 900: '#111720', 800: '#171F2B', 700: '#222D3B', 600: '#344354' },
        rem: { 200: '#C5E9F8', 300: '#9BD7F0', 400: '#70BBDD', 500: '#4D9FC4', 600: '#347C9D' },
        ram: { 200: '#F8D8E4', 300: '#F0B7CD', 400: '#D990B1', 500: '#BD7194', 600: '#96516F' },
        arcane: { 300: '#D8C9FF', 400: '#A78BFA', 500: '#9274E8', 600: '#7658C7', 700: '#59428F' },
        glow: '#E4EAF1', silver: '#E4EAF1', steel: '#9AA8B8', obsidian: '#0B0E14', graphite: '#202A36',
      },
      fontFamily: { display: ['Space Grotesk', 'sans-serif'], body: ['Outfit', 'sans-serif'], mono: ['IBM Plex Mono', 'monospace'] },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(.2,.7,.2,1) both',
        'pulse-slow': 'pulseSlow 8s ease-in-out infinite',
        drift: 'drift 24s ease-in-out infinite alternate',
        shimmer: 'shimmer 7s ease-in-out infinite',
        'spin-slow': 'spin 28s linear infinite',
        scan: 'scan 16s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: '0', transform: 'translateY(22px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseSlow: { '0%, 100%': { opacity: '0.25' }, '50%': { opacity: '0.62' } },
        drift: { '0%': { transform: 'translate3d(0, 0, 0) scale(1)' }, '100%': { transform: 'translate3d(28px, -22px, 0) scale(1.08)' } },
        shimmer: { '0%, 100%': { backgroundPosition: '0% center' }, '50%': { backgroundPosition: '100% center' } },
        scan: { '0%, 100%': { opacity: '0', transform: 'translateX(-8%) rotate(28deg)' }, '50%': { opacity: '0.7', transform: 'translateX(8%) rotate(28deg)' } },
      },
    },
  },
  plugins: [],
};
