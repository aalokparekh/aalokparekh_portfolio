
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090B10",
        secondary: "#151A23",
        card: "#11151D",
        accent: "#70C7FF",
        "accent-hover": "#A5DEFF",
        foreground: "#F1F5F9",
        muted: "#A1AAB8",
        silver: "#8D98A8",
        border: "#303744",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        "soft-blue": "0 0 30px rgba(112, 199, 255, 0.08)",
      },
    },
  },
  plugins: [],
};
