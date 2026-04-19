/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f5ff',
          purple: '#8a5bff',
          pink: '#ff4fd8'
        }
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 38, 135, 0.15)'
      }
    }
  },
  plugins: []
};
