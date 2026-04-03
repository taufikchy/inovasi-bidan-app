/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-light': '#F8F9FA', // Very light background
        'primary-green': '#D4EDDA', // Soft pastel green
        'primary-pink': '#F8D7DA', // Soft pastel pink
        'text-dark': '#343A40', // Dark grey for primary text
        'text-light': '#6C757D', // Lighter grey for secondary text
      },
    },
  },
  plugins: [],
}
