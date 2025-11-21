/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif']
      },
      colors: {
        primary: '#6C5CE7',
        accent: '#FF6B6B',
        soft: '#F7F8FC'
      }
    }
  },
  plugins: [],
}
