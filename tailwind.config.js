/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "soft-blue": "#C79A68",
        "pastel-green": "#8C9D8B",
        cream: "#F8F1E7",
        "light-gray": "#F3ECE2",
        lavender: "#B9836F",
        espresso: "#42332B",
        sand: "#DCC8AC",
        stone: "#9C8A7A",
        mist: "#FCF8F2"
      },
      fontFamily: {
        inter: ["Manrope", "sans-serif"],
        poppins: ["Cormorant Garamond", "serif"]
      },
      boxShadow: {
        glass: "0 24px 60px rgba(113, 87, 63, 0.14)"
      },
      backgroundImage: {
        "soft-grid":
          "radial-gradient(circle at 1px 1px, rgba(199,154,104,0.14) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};
