// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [ // ← YE WALA CONTENT ARRAY IMPORTANT HAI
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   prefix: "tw-", // ← YE LINE ADD KARNI HAI
//   corePlugins: {
//     preflight: false, // ← YE LINE ADD KARNI HAI
//   },
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  prefix: "tw-",
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      fontFamily :{
          poppins : ['Poppins', 'sans-serif'],
          montserrat: ['Montserrat', 'sans-serif']
      }
    },
  },
  plugins: [],
}