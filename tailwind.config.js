/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors:{
       primary:"hsl(25, 97%, 53%)",
        secondary:{
            white:"hsl(0, 100%, 100%)",
            lightGrey:"hsl(217, 12%, 63%)",
            grey:"#323A44",
            mediumGrey:"hsl(213, 19%, 18%)",
            darkGrey:"hsl(216, 12%, 8%)"
        }
      },
      fontWeight:{
        normal:400,
        bold:700
      },
      fontFamily:{
        sans: ['Overpass', 'ui-sans-serif', 'system-ui']
      }
    },
  },
  plugins: [],
}