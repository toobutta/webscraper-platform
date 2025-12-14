/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'forest': {
          900: '#1B4332',
          700: '#2D6A4F',
          500: '#40916C',
          300: '#74C69D',
          100: '#D8F3DC',
        },
        'earth': {
          900: '#3D2817',
          700: '#5C4033',
          500: '#8B7355',
          300: '#C4A77D',
          100: '#F5E6D3',
        },
        'canvas': {
          white: '#FFFEF7',
          cream: '#FDF6E3',
          linen: '#FAF0E6',
          beige: '#F5F5DC',
        },
        'terracotta': '#E07A5F',
        'golden': '#D4A373',
        'moss': '#606C38',
        'clay': '#BC6C25',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
    },
  },
  plugins: [],
}
