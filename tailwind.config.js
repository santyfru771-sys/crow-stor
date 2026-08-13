/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FAF9F6",
        ink: "#17140F",
        muted: "#75705F",
        gold: "#B8863F",
        goldsoft: "#EFE3CB",
        border: "#E7E1D2",
        danger: "#A8483D",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
