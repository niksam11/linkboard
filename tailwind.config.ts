import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-reverse': 'floatReverse 8s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'blob': 'blob 12s ease-in-out infinite',
        'blob-reverse': 'blob 14s ease-in-out infinite reverse',
        'morph': 'morph 10s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-24px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(20px) rotate(5deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)', borderRadius: '40% 60% 60% 40% / 60% 30% 70% 40%' },
          '25%': { transform: 'translate(20px, -30px) scale(1.1)', borderRadius: '60% 40% 30% 70% / 50% 60% 40% 50%' },
          '50%': { transform: 'translate(-10px, 20px) scale(0.95)', borderRadius: '30% 60% 70% 40% / 50% 30% 60% 70%' },
          '75%': { transform: 'translate(15px, 10px) scale(1.05)', borderRadius: '50% 40% 50% 60% / 40% 60% 40% 60%' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
}

export default config
