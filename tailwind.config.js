/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(221, 83%, 53%)',
        'primary-hover': 'hsl(221, 83%, 48%)',
        accent: 'hsl(142, 76%, 36%)',
        'accent-hover': 'hsl(142, 76%, 31%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 84%, 60%)',
        text: 'hsl(222, 47%, 11%)',
        'text-muted': 'hsl(215, 16%, 47%)',
        bg: 'hsl(0, 0%, 100%)',
        'bg-secondary': 'hsl(210, 40%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        'surface-hover': 'hsl(210, 40%, 96%)',
        border: 'hsl(214, 32%, 91%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(222, 47%, 11%, 0.08)',
        'card-hover': '0 8px 24px hsla(222, 47%, 11%, 0.12)',
        'modal': '0 16px 48px hsla(222, 47%, 11%, 0.16)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}