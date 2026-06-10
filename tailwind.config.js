/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#7A1F1F",
          dark: "#5C1414",
          light: "#9B3030",
        },
        gold: {
          DEFAULT: "#D4A017",
          light: "#E8BC45",
          dark: "#A87E0F",
        },
        grill: {
          DEFAULT: "#FF6B00",
          light: "#FF8A33",
          dark: "#D85A00",
        },
        cream: "#FFF8F0",
        ink: "#1E1E1E",
      },
      fontFamily: {
        display: ['"Playfair Display"', "serif"],
        heading: ['"Poppins"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4A017 0%, #FF6B00 100%)",
        "maroon-gradient": "linear-gradient(135deg, #7A1F1F 0%, #5C1414 100%)",
      },
      boxShadow: {
        warm: "0 20px 60px -15px rgba(122, 31, 31, 0.35)",
        gold: "0 10px 40px -10px rgba(212, 160, 23, 0.45)",
        card: "0 18px 50px -20px rgba(30, 30, 30, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "50%": { opacity: "0.7", transform: "scaleY(1.08)" },
        },
        smoke: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.5" },
          "100%": { transform: "translateY(-120px) scale(1.6)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        flicker: "flicker 2.5s ease-in-out infinite",
        smoke: "smoke 4s ease-out infinite",
        shimmer: "shimmer 3s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
