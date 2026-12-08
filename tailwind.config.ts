import type { Config } from "tailwindcss";
import typography from '@tailwindcss/typography';

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./*.{js,ts,jsx,tsx,mdx}", // Scans App.tsx, index.tsx etc in root
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-fredoka)", "var(--font-vazirmatn)", "var(--font-rubik)", "sans-serif"],
        fredoka: ["var(--font-fredoka)", "sans-serif"],
        vazirmatn: ["var(--font-vazirmatn)", "sans-serif"],
        rubik: ["var(--font-rubik)", "sans-serif"],
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'blink': 'blink 4s infinite',
        'wave': 'wave 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'fly-across': 'fly-across 20s linear infinite',
        'in': 'animate-in 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '33%': { transform: 'translateY(-5px) translateX(3px)' },
          '66%': { transform: 'translateY(3px) translateX(-3px)' },
        },
        'glow-pulse': {
          '0%, 100%': { filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.4))', transform: 'scale(1)' },
          '50%': { filter: 'drop-shadow(0 0 15px rgba(251, 191, 36, 0.6))', transform: 'scale(1.02)' },
        },
        blink: {
          '0%, 90%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(15deg)' },
        },
        'fly-across': {
          '0%': { transform: 'translateX(-10vw)' },
          '100%': { transform: 'translateX(110vw)' },
        }
      }
    },
  },
  plugins: [
    typography,
  ],
};
export default config;