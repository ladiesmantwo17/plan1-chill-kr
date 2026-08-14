/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'app-bg':       '#06060b',
        'card-bg':      '#0c0c15',
        'gold':         '#c9a84c',
        'gold-light':   '#e8c97a',
        'gold-dark':    '#a07c2a',
        'text-primary': '#f0ede6',
        'text-muted':   '#6a6878',
        'blue-accent':  '#4a8fff',
        'green-accent': '#4ade80',
        'red-accent':   '#f87171',
      },
      fontFamily: {
        sans: ['"Noto Sans KR"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
