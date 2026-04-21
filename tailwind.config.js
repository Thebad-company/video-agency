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
        'bg-primary': 'var(--bg-primary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'nav-bg': 'var(--nav-bg)',
        'border-color': 'var(--border-color)',
        'card-bg': 'var(--card-bg)',
        'card-border': 'var(--card-border)',
        'accent-primary': '#FF512F',
        'accent-secondary': '#5E4DFF',
      },
      fontFamily: {
        'impact': ['Anton', 'sans-serif'],
        'sans': ['Inter', 'sans-serif'],
        'geometric': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
