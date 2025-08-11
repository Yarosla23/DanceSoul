/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './app/views/**/*.html.erb',
      './app/helpers/**/*.rb',
      './app/javascript/**/*.js'
    ],
    theme: {
      extend: {
        fontFamily: {
          dance: ['"Dancing Script"', 'cursive'],
        },
      },
    },
    plugins: [],
  }
  