/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{svelte,js}'],
  theme: {
    extend: {
      colors: {
        // Snyk-inspired developer-security palette
        snyk: {
          bg: '#101318',
          panel: '#171a21',
          border: '#242a34',
          accent: '#0fbf7c', // Snyk green
          accentDark: '#0b8f5e',
          teal: '#00b8a9',
          text: '#e8ecf1',
          muted: '#8b93a1',
          danger: '#ff5b57',
          warn: '#f5b301',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 4px 20px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};
