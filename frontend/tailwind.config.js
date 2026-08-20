/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#E07A2F',
          50: '#FDF3E7',
          100: '#FAE1C4',
          200: '#F5C38A',
          300: '#EFA550',
          400: '#E8902F',
          500: '#E07A2F',
          600: '#C4621E',
          700: '#9A4B17',
          800: '#703610',
          900: '#46220A',
        },
        dark: {
          900: '#0F1419',
          800: '#1A1F2E',
          700: '#232A38',
          600: '#2D3548',
          500: '#364052',
          400: '#4B5563',
          300: '#6B7280',
        },
        confidence: {
          high: '#4CAF50',
          medium: '#F59E0B',
          low: '#DC3545',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        odia: ['Noto Sans Odia', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'progress': 'progress 1s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        progress: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
    },
  },
  plugins: [],
}
