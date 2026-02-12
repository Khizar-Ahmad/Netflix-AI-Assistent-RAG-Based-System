/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // If you have an HTML file in the root
    "./src/**/*.{js,ts,jsx,tsx}", // Include all JS/TS/React files inside `src`
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.{js,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
