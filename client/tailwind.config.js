/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {
      colors: {
        // Islamic color palette
        'desert-beige': {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#e8ddd0',
          300: '#d4c4b0',
          400: '#b8a085',
          500: '#9d8266',
          600: '#8a6f55',
          700: '#725a47',
          800: '#5d4a3c',
          900: '#4d3e33',
        },
        'deep-green': {
          50: '#f0f9f7',
          100: '#ccede6',
          200: '#99dbcd',
          300: '#66c9b4',
          400: '#33b79b',
          500: '#0d9488', // Main Islamic green
          600: '#0a7670',
          700: '#065f46', // Deep emerald green
          800: '#085858',
          900: '#041c28',
        },
        'crescent-blue': {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
        },
        'beige-gold': {
          50: '#fef9e7',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#d4af37', // Beige gold
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        'night-sky': {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#627d98',
          500: '#486581',
          600: '#334e68',
          700: '#1e3a5f', // Night-sky navy
          800: '#102a43',
          900: '#0a1a2e',
        },
        islamic: {
          green: '#0d9488',
          gold: '#d4af37',
        }
      },
      fontFamily: {
        'arabic': ['Amiri', 'Cairo', 'Tajawal', 'serif'],
        'arabic-heading': ['Amiri', 'Cairo', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'crescent-glow': 'crescentGlow 3s ease-in-out infinite',
        'star-twinkle': 'starTwinkle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(13, 148, 136, 0.4)',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(13, 148, 136, 0.8)',
            transform: 'scale(1.05)'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { 
            filter: 'drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))',
          },
          '100%': { 
            filter: 'drop-shadow(0 0 30px rgba(212, 175, 55, 0.9))',
          },
        },
        crescentGlow: {
          '0%, 100%': { 
            filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.6))',
            opacity: '0.9'
          },
          '50%': { 
            filter: 'drop-shadow(0 0 40px rgba(212, 175, 55, 1))',
            opacity: '1'
          },
        },
        starTwinkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      }
    },
  },
  plugins: [],
}
