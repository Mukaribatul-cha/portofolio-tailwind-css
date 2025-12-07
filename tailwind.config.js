/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    container: {
      center: true,
      padding:'16px',
    },
    extend: {
      colors: {
        primary:'oklch(85.5% 0.138 181.071)',
        dark : 'oklch(44.6% 0.043 257.281)',
        secondary:'oklch(44.6% 0.043 257.281)',
        rose: 'oklch(58.6% 0.253 17.585)',
        cyan: 'oklch(71.5% 0.143 215.221)',
      },
      screens: {
        '2xl' : '1320px',
      },
    },
  },
  plugins: [],
}

