/** @type {import('tailwindcss').Config} */
import nitroui from "@nitrobrain/ui/tailwind";

export default {
  presets: [nitroui],
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}",
    "./node_modules/@nitrobrain/ui/dist/**/*.{js,mjs,cjs}",
  ],
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [],
};
