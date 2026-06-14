/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1E293B",
        brand: "#4F46E5",
        violet: "#7C3AED",
        cyan: "#06B6D4",
        mint: "#10B981",
        amber: "#D97706",
      },
      boxShadow: {
        soft: "0 12px 40px rgba(79, 70, 229, 0.18)",
      },
    },
  },
  plugins: [],
};
