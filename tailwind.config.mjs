
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}',
    './public/**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        accent: '#0ea5e9',
        ink: '#e5e7eb',
        surface: '#0f172a'
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out both'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        fadeIn: {
          '0%': { opacity: 0, transform: 'translateY(10px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: []
}
