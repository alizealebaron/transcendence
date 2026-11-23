// WARNING : This is a LEGACY config file. 
// It may be unsupported in future releases of Tailwind CSS.

// https://tailwindcss.com/docs/functions-and-directives#config-directive

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {

        'blue0' :     '#000712',
        'blue1' :     '#000E24',
        'blue2' :     '#001C4A',
        'blue3' :     '#00296B',
        'blue4' :     '#003F88',
        'blue5' :     '#00509D',
        'blue6' :     '#0054AD',
        'whit1' :     '#F0F5FA',
        'yell1' :     '#FFD500',
        'yell2' :     '#FDC500',
        'yell3' :     '#EDA600',
        'yell4' :     '#DC9A00',
		'yell5' :     '#B88100',
        'error' :     '#AA0E28',
        'error1':     '#970C23',
        'green' :     '#0e8c1e',
        'green1':     '#0a7d19',
        
        // === type bg ===
        'bug':       '#F0FDD5',
        'dark':      '#a49da5',
        'dragon':    '#B7C5FF',
        'electric':  '#FFEE91',
        'fairy':     '#F8E0FF',
        'fighting':  '#F8D7C7',
        'fire':      '#FDE0B9',
        'flying':    '#ECF3FF',
        'ghost':     '#E5C2F0',
        'grass':     '#C6FDB7',
        'ground':    '#F8E099',
        'ice':       '#EAFBFF',
        'normal':    '#EBEBF0',
        'poison':    '#C79AEC',
        'psychic':   '#FFCBF4',
        'rock':      '#F5EABF',
        'steel':     '#E5EBFA',
        'water':     '#CFECFF',

        // === type badge === //
        'badge-bug':       '#A6B91A',
        'badge-dark':      '#705746',
        'badge-dragon':    '#6F35FC',
        'badge-electric':  '#F7D02C',
        'badge-fairy':     '#D685AD',
        'badge-fighting':  '#C22E28',
        'badge-fire':      '#EE8130',
        'badge-flying':    '#A98FF3',
        'badge-ghost':     '#735797',
        'badge-grass':     '#7AC74C',
        'badge-ground':    '#E2BF65',
        'badge-ice':       '#96D9D6',
        'badge-normal':    '#A8A77A',
        'badge-poison':    '#A33EA1',
        'badge-psychic':   '#F95587',
        'badge-rock':      '#B6A136',
        'badge-steel':     '#B7B7CE',
        'badge-water':     '#6390F0',

      },
      fontFamily: {
        stormgust: ["stormgust", "sans-serif"],
        zt_nature: ["zt_nature", "sans-serif"],
        helpme: ["helpme", "sans-serif"],
		    made_tommy: ["made_tommy", "sans-serif"]
      },
      keyframes: {
        'fade-in':  { from: { opacity: 0 }, to: { opacity: 1 } },
        'fade-out': { from: { opacity: 1 }, to: { opacity: 0 } },
        'modal-in': {
          from: { opacity: 0, transform: 'translateY(-1rem) scale(0.95)' },
          to:   { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
        'modal-out': {
          from: { opacity: 1, transform: 'translateY(0) scale(1)' },
          to:   { opacity: 0, transform: 'translateY(-1rem) scale(0.95)' },
        },
      },
      animation: {
        'fade-in':   'fade-in 0.2s ease-out both',
        'fade-out':  'fade-out 0.2s ease-in both',
        'modal-in':  'modal-in 0.25s ease-out both',
        'modal-out': 'modal-out 0.2s ease-in both',
      },
    },
  },
  plugins: [],
}

