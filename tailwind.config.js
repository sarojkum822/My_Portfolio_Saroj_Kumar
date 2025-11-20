/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.css",
    "./index.css",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mist: {
          50: '#f4fbfb',
          100: '#e7f7f4',
          200: '#cdeee6',
          300: '#a4dacf',
          400: '#7abfae',
          500: '#5aa397',
          600: '#44837b',
          700: '#366963',
          800: '#2f5451',
          900: '#274544',
          950: '#142526',
        },
        dusk: {
          50: '#f5f6fb',
          100: '#e8eaf8',
          200: '#ced3f1',
          300: '#a6b1e5',
          400: '#7e8dd6',
          500: '#6570c9',
          600: '#4f55b4',
          700: '#414492',
          800: '#373876',
          900: '#2f315f',
          950: '#1b1b36',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 255, 255, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(255, 255, 255, 0.5), 0 0 30px rgba(255, 255, 255, 0.3)' }
        }
      }
    },
  },
  plugins: [],
}