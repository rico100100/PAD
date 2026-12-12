
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {50:'var(--vena-soft)',100:'var(--vena-hover)',200:'var(--vena-border)',600:'var(--vena-accent)',700:'var(--vena-accent-hover)',800:'var(--vena-navy)'}
      },
      boxShadow: {
        soft:'var(--vena-shadow)',
        softHover:'var(--vena-shadow)'
      }
    },
  },
  plugins: [],
}
