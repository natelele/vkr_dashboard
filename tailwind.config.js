/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Manrope", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)",
        card: "0 8px 30px rgba(15, 23, 42, 0.08)",
      },
      colors: {
        ink: "#142033",
        muted: "#667085",
        line: "#E6EAF0",
        panel: "#FFFFFF",
        canvas: "#F6F8FB",
        brand: "#1B5FAE",
        success: "#15803D",
        warning: "#B7791F",
        elevated: "#C05621",
        danger: "#B42318",
      },
    },
  },
  plugins: [],
};
