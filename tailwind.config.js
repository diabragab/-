/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        hand: ['"Patrick Hand"', '"Baloo Bhaijaan 2"', '"Comic Sans MS"', 'cursive'],
        title: ['"Gochi Hand"', 'Marhey', '"Patrick Hand"', 'cursive'],
        scrawl: ['"Caveat"', '"Aref Ruqaa"', '"Patrick Hand"', 'cursive'],
      },
      colors: {
        paper: '#fbf5e4',
        paperDark: '#f3ead0',
        ink: '#3b2f2f',
        graphite: '#5a5550',
        rule: '#a9c4e4',
        margin: '#e59a9a',
        pencilRed: '#d9483b',
        pencilOrange: '#f08a2c',
        pencilGreen: '#7fb85f',
      },
    },
  },
  plugins: [],
}
