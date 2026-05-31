/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#eef7ff',
          100: '#d8eeff',
          200: '#b8e0ff',
          300: '#89cbff',
          400: '#52aaf7',
          500: '#1d87e4',
          600: '#126bc4',
          700: '#11549b',
          800: '#13467f',
          900: '#163c69',
        },
        accent: {
          300: '#ffd18a',
          400: '#ffb64d',
          500: '#f68b1f',
          600: '#db7110',
        },
      },
      boxShadow: {
        soft: '0 18px 60px rgba(18, 61, 105, 0.12)',
      },
    },
  },
  plugins: [],
}