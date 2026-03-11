/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0D0D0D",
        turquoise: "#00E5E5",
        turquoiseSoft: "#05FFFF",
        textDim: "#B0B0B0",
      },
      borderRadius: {
        blob: "2rem",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,229,229,0.25)",
      },
    },
  },
  plugins: [],
};

