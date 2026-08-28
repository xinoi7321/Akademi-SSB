/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#004d98',
        brand2: '#a50044',
        brand3: '#7a0035',
        accent: '#edbb00',
        barca: {
          red: '#a50044',
          blue: '#004d98',
          yellow: '#edbb00',
        },
        ink: '#002b5c',
        paper: '#ffffff',
        surface: '#ffffff',
        surface2: '#f0f4f8',
        muted: '#5a6a7a',
        line: '#dce4ec',
      },
      fontFamily: {
        sans: ['Lato', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg,#004d98 0%,#a50044 100%)',
        'accent-gradient': 'linear-gradient(135deg,#edbb00 0%,#f5d547 100%)',
        'pitch-lines': "linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,43,92,0.12)',
        glow: '0 6px 24px rgba(0,43,92,0.30)',
        gold: '0 6px 20px rgba(237,187,0,0.35)',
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
