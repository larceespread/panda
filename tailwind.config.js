/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#E31E24",
        secondary: "#1A1A2E",
        accent: "#F5A623",
      },
      animation: {
        "bounce-slow": "bounce 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
