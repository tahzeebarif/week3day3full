/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: '#0a0a0f',
        surface: '#12121a',
        surface2: '#1a1a26',
        accent: '#7c6ff7',
        accent2: '#f7c96f',
        accent3: '#6ff7c9',
        danger: '#ff4d6d',
        success: '#06d6a0',
        warning: '#ffd166',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'slideUp': 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1)',
        'spin-slow': 'spin 0.8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-30px) scale(1.05)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
