/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        dark: {
          950: '#030303',
          900: '#070709', // carbon background
          800: '#0f0f13', // secondary background
          700: '#17171d', // cards
          600: '#22222c', // border/hover background
        },
        accent: {
          purple: '#8b5cf6', // refined neon purple
          blue: '#3b82f6',   // sleek blue
          cyan: '#10b981',   // refined cyber-green instead of heavy cyan!
          glow: '#a855f7',
        },
      },
      animation: {
        'glow-pulse': 'glowPulse 6s ease-in-out infinite',
        'terminal-cursor': 'cursorBlink 0.8s step-end infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.6' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(139, 92, 246, 0.04) 0%, transparent 70%), radial-gradient(ellipse at 80% 80%, rgba(59, 130, 246, 0.03) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
}
