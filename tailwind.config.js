/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f0f0f5',
          100: '#d4d4e4',
          200: '#b3b3cc',
          300: '#8f8fb3',
          400: '#71719d',
          500: '#5a5a85',
          600: '#4d4d70',
          700: '#42425e',
          800: '#38384d',
          900: '#1a1a2e',
          950: '#0d0d1a',
        },
        accent: {
          50: '#eef9ff',
          100: '#d9f1ff',
          200: '#bce8ff',
          300: '#8adaff',
          400: '#4cc4ff',
          500: '#1aa8ff',
          600: '#0088f5',
          700: '#006dd4',
          800: '#005aac',
          900: '#004d99',
          950: '#003373',
        },
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 5s ease infinite',
        'pulse-color': 'pulse-color 4s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(26, 168, 255, 0.4)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(26, 168, 255, 0.6)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-color': {
          '0%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)' },
          '33%': { boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)' },
          '66%': { boxShadow: '0 0 20px rgba(6, 182, 212, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
};
