import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f1f5fa',
          100: '#dce6f3',
          200: '#b8cbe4',
          300: '#8aa8d0',
          400: '#5f87bb',
          500: '#3b6aa8',
          600: '#2c5489',
          700: '#1f4273',
          800: '#173358',
          900: '#10274a',
          950: '#0a1a33',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        settle: {
          '0%': { opacity: '0', transform: 'translateY(-16px) rotate(-10deg) scale(1.2)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        settle: 'settle 650ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
