/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1F4D2B',
          deep: '#3E6B3B',
          light: '#2A5D37',
        },
        honey: {
          DEFAULT: '#C58B2C',
          raw: '#E8A339',
          light: '#F3D282',
        },
        brown: {
          dark: '#4A2C16',
          earth: '#6B4B2A',
          warm: '#825C37',
        },
        charcoal: {
          DEFAULT: '#0B0B0B',
          light: '#151515',
          medium: '#1F1F1F',
        },
        beige: {
          DEFAULT: '#e7d8b1',
          warm: '#E7D8B1',
          light: '#F3EAD3',
          dark: '#D8C596',
        },
        ember: '#D47A22',
        bamboo: '#5E8C31',
        gold: '#C58B2C',
        leaf: '#3E6B3B',
        fire: '#D47A22',
        darkbrown: '#4A2C16',
        earthbrown: '#6B4B2A',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        lora: ['Lora', 'serif'],
        tamil: ['Noto Serif Tamil', 'serif'],
        'serif-cinzel': ['Cinzel', 'serif'],
        'serif-lora': ['Lora', 'serif'],
        'serif-garamond': ['Cormorant Garamond', 'serif'],
        'serif-tamil': ['Noto Serif Tamil', 'serif'],
      },
      animation: {
        'fog': 'fog 60s linear infinite',
        'fog-slow': 'fog-slow 90s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 12s ease-in-out infinite',
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
      },
      keyframes: {
        fog: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fog-slow': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(10px, -20px)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: 0.3 },
          '50%': { opacity: 0.7 },
        }
      }
    },
  },
  plugins: [],
}
