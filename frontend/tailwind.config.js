/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palet ala FC Barcelona (barcaacademy.fcbarcelona.com)
        brand: '#154284', // biru navy utama
        brand2: '#0e2c58', // navy lebih gelap
        brand3: '#1d4ed8', // biru aksen
        brandRed: '#cd122d', // merah Barça
        accent: '#fdc52c', // emas Barça (aksen dominan)
        accent2: '#f5d796',
        pitch: '#0f9d58',
        ink: '#181733', // navy gelap untuk footer/bagian gelap
        paper: '#eceef1', // abu-abu terang pengganti putih
      },
      fontFamily: {
        sans: ['Lato', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg,#154284 0%,#0e2c58 55%,#cd122d 100%)', // blaugrana (Barça)
        'accent-gradient': 'linear-gradient(135deg,#f5d796 0%,#fdc52c 100%)',
        'pitch-lines': "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        soft: '0 10px 30px rgba(21,66,132,0.12)',
        glow: '0 6px 24px rgba(21,66,132,0.30)',
        gold: '0 6px 20px rgba(253,197,44,0.35)',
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
