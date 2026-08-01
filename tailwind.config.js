/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F766E',
          soft: '#CCFBF1',
          dark: '#115E59',
        },
        secondary: {
          DEFAULT: '#D97706',
          soft: '#FEF3C7',
        },
        surface: {
          DEFAULT: '#F8FAFC',
          elevated: '#FFFFFF',
          muted: '#E2E8F0',
        },
        ink: {
          DEFAULT: '#0F172A',
          muted: '#475569',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
      boxShadow: {
        soft: '0 12px 40px -16px rgba(15, 118, 110, 0.35)',
      },
    },
  },
  plugins: [],
}
