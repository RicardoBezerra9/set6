/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#003866', // deep blue similar to Moura Fácil
        secondary: '#F5A623', // warm yellow similar to Moura Fácil
        light: '#F5F9FC', // very light blue used for backgrounds
        muted: '#4A4A4A',
      },
    },
  },
  plugins: [],
};