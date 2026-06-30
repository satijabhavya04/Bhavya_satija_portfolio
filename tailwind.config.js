/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#050505',
        accent: '#b7ff2a',
        muted: '#b8b8b8',
        line: 'rgba(255,255,255,0.14)',
        panel: 'rgba(255,255,255,0.04)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 34px rgba(183,255,42,0.18)',
        card: '0 24px 90px rgba(0,0,0,0.45)',
      },
    },
  },
  plugins: [],
}
