module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B5CF6',
          foreground: '#FFFFFF'
        },
        accent: '#EC4899',
        card: '#FFFFFF',
        muted: {
          foreground: '#6B7280'
        }
      },
      fontFamily: {
        cursive: ['"Dancing Script"', 'cursive'],
        display: ['"Poppins"', 'sans-serif']
      }
    }
  }
}