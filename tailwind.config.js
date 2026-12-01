/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        settle: {
          dark: "#123332",
          darkHover: "#1B4745",
          primary: "#115E59",
          secondary: "#1F4A36",
          canvas: "#F4F4F5",
          card: "#FFFFFF",
          border: "#E9E9E9",
          textDark: "#123332",
          textMuted: "#686868",
          textSub: "#5A5F6B",
          mint: "#D5E5E5",
          accentGreen: "#158F15",
        },
      },
      fontFamily: {
        sans: ["'Bricolage Grotesque'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        bricolage: ["'Bricolage Grotesque'", "sans-serif"],
        ibm: ["'IBM Plex Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
