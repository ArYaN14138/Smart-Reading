/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#f5f1e8',
        ink: '#1f1d1a',
        accent: '#7c5c31',
        reader: {
          paper: '#f6f1e8',
          shell: '#ddd0c0',
          dusk: '#151515',
          panel: '#1f1f1f',
          line: '#d7c6b3',
          moss: '#dde2cf',
        },
        stone: {
          25: '#fcfbf8',
        },
      },
      boxShadow: {
        paper: '0 24px 80px rgba(26, 22, 17, 0.18)',
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
