/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#050505",
        secondary: "#121212",
        card: "#1a1a1a",
        accent: "#00f0ff",
        danger: "#ff003c",
        warning: "#ffeb3b",
        success: "#00e676",
        border: "#2a2a2a"
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      }
    },
  },
  plugins: [],
}
