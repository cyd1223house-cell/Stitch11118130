/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'hero-bg': '#2D1B14',
        'content-bg': '#FFFBF5',
        'btn-color': '#E37C07',
        'btn-hover': '#9D1B1B',
        'primary-text': '#2D1B14',
        'secondary-text': '#523428',
        'brand-red': '#9D1B1B',
        'brand-yellow': '#F2B705',
      },
      fontFamily: {
        sans: ['Noto Sans TC', 'sans-serif'],
        serif: ['Noto Serif TC', 'serif'],
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
