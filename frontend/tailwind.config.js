/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      ink: '#06060A',
      'ink-2': '#0d0d12',
      'ink-3': '#131318',
      gold: '#C8A45A',
      'gold-2': '#E8C87A',
      fog: '#88889A',
      white: '#F8F6F2',
      green: '#2EAA6A',
      transparent: 'transparent',
      current: 'currentColor',
    },
    fontFamily: {
      serif: ['Cormorant Garamond', 'serif'],
      sans: ['DM Sans', 'sans-serif'],
      mono: ['DM Mono', 'monospace'],
    },
    extend: {
      animation: {
        blink: 'blink 1.5s ease-in-out infinite',
        particleFall: 'particleFall linear infinite',
        sepBlink: 'sepBlink 1s step-end infinite',
        mapPulse: 'mapPulse 3.5s ease-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.15' },
        },
        particleFall: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '15%': { opacity: '0.55' },
          '85%': { opacity: '0.25' },
          '100%': { opacity: '0', transform: 'translateY(100vh)' },
        },
        sepBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.1' },
        },
        mapPulse: {
          '0%': { opacity: '0.6', transform: 'scale(0.75)' },
          '100%': { opacity: '0', transform: 'scale(1.4)' },
        },
      },
    },
  },
  plugins: [],
}

