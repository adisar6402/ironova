export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          dark: '#0B6E4F',
        },
        gray: {
          light: '#F9FAFB',
          dark: '#1F2937',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInZoom: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideInBottom: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(11, 110, 79, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(11, 110, 79, 0.6)' },
        },
        steamEffect: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '50%': { opacity: '0.8' },
          '100%': { opacity: '0', transform: 'translateY(20px)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s ease-out',
        fadeInZoom: 'fadeInZoom 0.8s ease-out',
        slideInBottom: 'slideInBottom 0.8s ease-out',
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        glow: 'glow 2s ease-in-out infinite',
        steamEffect: 'steamEffect 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
