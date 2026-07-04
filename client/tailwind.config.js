/** @type {import('tailwindcss').Config} */
export default {
  content: [  
    "./index.html",  
    "./src/**/*.{js,ts,jsx,tsx}",  
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0a66c2", // LinkedIn Blue
        secondary: "#f8fafc", // Light Slate Background
        background: "#f8fafc",
        panel: "#ffffff", // White cards
        borderDark: "#e2e8f0", // Light border
        textGold: "#0a66c2",
        gold: "#0a66c2",
        goldBright: "#004182",
        goldDim: "rgba(10, 102, 194, 0.08)"
      },
      fontFamily: {
        primary: ["Outfit", "sans-serif"],
        secondary: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
