/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0F1117',
        surface: '#161B22',
        'surface-hover': '#1C2128',
        border: '#262C36',
        primary: '#F8FAFC',
        secondary: '#94A3B8',
        accent: '#6366F1',
        'accent-hover': '#4F46E5',
        danger: '#EF4444',
        success: '#10B981',
        warning: '#F59E0B'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
