/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 13%)',
        accent: 'hsl(140, 70%, 50%)',
        primary: 'hsl(210, 70%, 50%)',
        surface: 'hsl(220, 20%, 15%)',
        'text-primary': 'hsl(220, 15%, 90%)',
        'text-secondary': 'hsl(220, 15%, 70%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 60%, 5%, 0.12)',
      },
    },
  },
  plugins: [],
}