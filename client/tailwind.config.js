/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['ui-serif', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      },
      colors: {
        emerald: {
          500: '#10b981'
        }
      },
      boxShadow: {
        soft: '0 0 0 1px rgba(16,185,129,0.18), 0 0 24px rgba(16,185,129,0.12)'
      }
    }
  },
  plugins: []
};

