/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: '#090d16',
        darkCard: '#111726',
        darkBorder: 'rgba(255, 255, 255, 0.05)',
        cyberIndigo: '#6366f1',
        cyberPurple: '#a855f7',
        cyberCyan: '#06b6d4',
        cyberEmerald: '#10b981',
        cyberAmber: '#f59e0b',
        cyberRose: '#f43f5e',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        glowCyan: '0 0 20px rgba(6, 182, 212, 0.15)',
        glowIndigo: '0 0 20px rgba(99, 102, 241, 0.15)',
        glowPurple: '0 0 20px rgba(168, 85, 247, 0.15)',
      }
    },
  },
  plugins: [],
}
