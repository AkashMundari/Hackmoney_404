import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};
export default config;

// wrap your existing tailwind config with 'withAccountKitUi'
// export default withAccountKitUi(
//   {
//     // your tailwind config here
//     // if using tailwind v4, this can be left empty since most options are configured via css
//     // if using tailwind v3, add your existing tailwind config here - https://v3.tailwindcss.com/docs/installation/using-postcss
//     content: [
//       "./pages/**/*.{js,ts,jsx,tsx,mdx}",
//       "./components/**/*.{js,ts,jsx,tsx,mdx}",
//       "./app/**/*.{js,ts,jsx,tsx,mdx}",
//     ],
//     theme: {
//       extend: {
//         fontFamily: {
//           sans: ["DM Sans", "sans-serif"],
//         },
//         colors: {
//           background: "var(--background)",
//           foreground: "var(--foreground)",
//         },
//       },
//     },
//     plugins: [],
//   },
//   {
//     // override account kit themes
//     colors: {
//       "btn-primary": createColorSet("#363FF9", "#a024f5"),
//       "fg-accent-brand": createColorSet("#363FF9", "#a024f5"),
//     },
//   },
// );
