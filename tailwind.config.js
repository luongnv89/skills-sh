/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#fafafa",
        muted: "#a3a3a3",
        border: "#262626",
        "muted-foreground": "#a3a3a3",
      },
      fontFamily: {
        mono: ['Fira Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}