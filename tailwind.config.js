export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-navy": "#0B2F6B",
        "brand-sky": "#0E8FD0",
        "brand-action": "#0875A8",
        "brand-gold": "#B8934A",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
