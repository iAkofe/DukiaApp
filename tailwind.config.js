/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        'carousel-progress': {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-in-right': {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'carousel-progress': 'carousel-progress 5s linear forwards',
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in-left': 'fade-in-left 0.6s ease-out forwards',
        'fade-in-right': 'fade-in-right 0.6s ease-out forwards',
        'scale-in': 'scale-in 0.5s ease-out forwards',
      },
      colors: {
        // Dukia green brand system
        primary: '#1F4D41',
        'primary-light': '#2E6B5B',
        'primary-dark': '#143128',
        // navy aliases retained (now green-valued) for any legacy classes
        navy: '#1F4D41',
        'navy-light': '#2E6B5B',
        'navy-dark': '#143128',
        accent: '#E0A82E',
        'accent-soft': '#F5C86B',
        tenant: '#DDFCE7',
        landlord: '#FFFFFF',
        service: '#FFFFFF',
        yellow: '#F5E03D',
        orange: '#FF7D3C',
        ink: '#2b2b2b',
        muted: '#6a6a6a',
        line: '#e6e6e6',
        'step-yellow': '#fff7d6',
        'step-purple': '#e7ddff',
        'step-green': '#e0ffd9',
        'card-navy': '#e6f4ec',
        'card-green': '#e6f4ec',
        'card-cream': '#fff6d6',
        // Green brand aliases for legacy classes
        'green-dark': '#1F4D41',
        'green-accent': '#E0A82E',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'manrope': ['Manrope', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
