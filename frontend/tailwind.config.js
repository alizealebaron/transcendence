/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        'blue1': '#000E24',
        'blue2': '#001C4A',
        'blue3': '#00296B',
        'blue4': '#003F88',
        'blue5': '#00509D',
        'whit1': '#F0F5FA',
        'yell1': '#FFD500',
        'yell2': '#FDC500',
      },
      fontFamily: {
        stormgust: ["stormgust", "sans-serif"],
        zt_nature: ["zt_nature", "sans-serif"],
        helpme: ["helpme", "sans-serif"]
      },
    },
  },
  plugins: [],
}

