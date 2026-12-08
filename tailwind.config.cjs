module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'system-ui', 'sans-serif'],
      },
      colors: {
        coop: {
          50: '#effaf4',
          100: '#d8f3e5',
          200: '#b3e6cd',
          300: '#81d2ae',
          400: '#4cb88a',
          500: '#279c6e',
          600: '#197d57',
          700: '#146447',
          800: '#12503a',
          900: '#0f4130',
          950: '#07241a',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
      },
    },
  },
  plugins: [],
};
