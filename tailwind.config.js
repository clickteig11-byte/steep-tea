/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plaster: '#EAE4D8',
        'plaster-light': '#EFECE4',
        'plaster-warm': '#DFD8C8',
        forest: '#132A1F',
        sage: '#9EAD92',
        terracotta: '#C68466',
        lavender: '#B9ABC2',
        ochre: '#D9A85B',
        cobalt: '#345787',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Instrument Serif"', 'Georgia', 'serif'],
        'instrument': ['"Instrument Serif"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
