/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffaf2',
          100: '#fef0d7',
        },
        cacao: {
          700: '#4d2f23',
          800: '#3a241d',
          900: '#241611',
        },
        caramel: {
          400: '#d99856',
          500: '#c87d3f',
        },
        pistachio: {
          500: '#86a96f',
          600: '#6f9159',
        },
      },
      boxShadow: {
        soft: '0 10px 35px -15px rgba(58, 36, 29, 0.4)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 650ms ease-out both',
      },
    },
  },
  plugins: [],
};
