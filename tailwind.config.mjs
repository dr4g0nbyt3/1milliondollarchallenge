/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        gold: '#FFD700',
        neon: '#00FF88',
        danger: '#FF3B3B',
        warn: '#FF8C00',
        bg: '#080A0E',
        panel: '#0D1117',
        bord: '#1C2333',
        dim: '#484F58',
        ink: '#C9D1D9',
      },
      fontFamily: {
        ops: ['"Black Ops One"', 'cursive'],
        mono: ['"Share Tech Mono"', 'monospace'],
        cond: ['"Barlow Condensed"', 'sans-serif'],
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.5' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.3' } },
        shimmer: { '0%': { opacity: '0' }, '50%': { opacity: '1' }, '100%': { opacity: '0' } },
        celebrate: {
          '0%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.06)' },
          '60%': { transform: 'scale(0.97)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-20px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        gridDrift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
        glowPulse: {
          '0%,100%': { textShadow: '0 0 20px rgba(255,215,0,0.4), 0 0 60px rgba(255,215,0,0.15)' },
          '50%': { textShadow: '0 0 40px rgba(255,215,0,0.8), 0 0 100px rgba(255,215,0,0.4)' },
        },
      },
      animation: {
        blink: 'blink 1s infinite',
        pulseDot: 'pulseDot 2s infinite',
        shimmer: 'shimmer 1.5s infinite',
        celebrate: 'celebrate 0.6s ease',
        fadeInUp: 'fadeInUp 0.5s ease both',
        scan: 'scan 6s linear infinite',
        gridDrift: 'gridDrift 8s linear infinite',
        glowPulse: 'glowPulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
