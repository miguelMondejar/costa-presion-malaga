/** @type {import('tailwindcss').Config} */

import { COLORS } from './src/utils/colorConfig.js';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: COLORS.primary,
        secondary: COLORS.secondary,
        'secondary-dark': COLORS.secondaryDark,
        gold: COLORS.gold,
        dark: COLORS.dark,
        white: COLORS.white,
        whatsapp: COLORS.whatsapp,
      },
    },
  },
  plugins: [],
}
