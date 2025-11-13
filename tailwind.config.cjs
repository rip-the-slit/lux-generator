/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        negro: "#231f20",
        dorado: "#a6864f",
        dorado2: "#c1a678"
      }
    },
  },
  plugins: [],
};
