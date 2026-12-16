/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          50: '#FFFFFF',
          100: '#F7FAF3',
          200: '#EDF4E4',
          300: '#DCE9CB',
        },
        ink: {
          950: '#0B0F0A',
          900: '#141B12',
          700: '#242E22',
          500: '#3B4838',
          400: '#4F5E4B',
        },
        lime: {
          50: '#F7FEE7',
          100: '#ECFCCB',
          200: '#D9F99D',
          300: '#BEF264',
          400: '#A3E635',
          500: '#84CC16',
          600: '#5C960C',
          700: '#3F6212',
          800: '#365314',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
