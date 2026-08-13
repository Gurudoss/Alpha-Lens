/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50: '#f7f8fa',
          100: '#eef0f4',
          200: '#dde1e9',
          300: '#c2c8d4',
          400: '#9aa3b3',
          500: '#6b7484',
          600: '#4e5666',
          700: '#3a4150',
          800: '#272d3a',
          900: '#161b26',
          950: '#0c0f17',
        },
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdcff',
          300: '#8ec5ff',
          400: '#59a4ff',
          500: '#3380fb',
          600: '#1d63f0',
          700: '#164ce0',
          800: '#193fb5',
          900: '#1a3a8f',
        },
        accent: {
          400: '#10b981',
          500: '#059669',
          600: '#047857',
        },
        success: { 500: '#10b981', 600: '#059669' },
        warning: { 500: '#f59e0b', 600: '#d97706' },
        error: { 500: '#ef4444', 600: '#dc2626' },
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgba(16,23,40,0.04), 0 1px 3px 0 rgba(16,23,40,0.06)',
        card: '0 1px 3px 0 rgba(16,23,40,0.05), 0 4px 12px -2px rgba(16,23,40,0.06)',
        lift: '0 4px 16px -2px rgba(16,23,40,0.08), 0 12px 32px -4px rgba(16,23,40,0.10)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'fade-up': 'fade-up 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'pulse-soft': 'pulse-soft 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
