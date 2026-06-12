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
        light: {
          bg: '#ffffff', // pure white background
          card: '#ffffff', // bright card bg
          border: 'rgba(0, 0, 0, 0.05)', // light system lines
          text: '#09090b', // dark ink text
          muted: '#71717a', // low-contrast monochrome text
        },
        accent: {
          purple: '#6366f1', // clean indigo
          blue: '#2563eb',   // professional blue
          cyan: '#059669',   // forest emerald
          glow: '#8b5cf6',   // violet glow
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
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, rgba(99, 102, 241, 0.05) 0%, transparent 70%), radial-gradient(ellipse at 80% 80%, rgba(37, 99, 235, 0.03) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
}
