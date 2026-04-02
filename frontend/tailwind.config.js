/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        background: "#f8fafc",
        card: "#ffffff",
        text: "#0f172a"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.05)"
      }
    },
  },
  plugins: [],
};
