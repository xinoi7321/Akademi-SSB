/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0c1e3e',
        brand2: '#12356b',
        brand3: '#1d4ed8',
        accent: '#f2b705',
        accent2: '#facc15',
        pitch: '#0f9d58',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg,#0c1e3e 0%,#12356b 55%,#1d4ed8 100%)',
        'accent-gradient': 'linear-gradient(135deg,#facc15 0%,#f2b705 100%)',
        'pitch-lines': "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        soft: '0 10px 30px rgba(12,30,62,0.12)',
        glow: '0 6px 24px rgba(12,30,62,0.30)',
        gold: '0 6px 20px rgba(242,183,5,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out',
      },
    },
  },
  plugins: [],
}
