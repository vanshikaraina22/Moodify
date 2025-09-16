/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          primary: '#1a1a2e',
          secondary: '#16213e',
          accent: '#0f3460',
          glow: '#e94560',
          star: '#ffd700',
          planet: '#4facfe',
          comet: '#00f2fe'
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'twinkle': 'twinkle 1.5s ease-in-out infinite',
        'orbit': 'orbit 20s linear infinite',
        'gradient': 'gradient 3s ease-in-out infinite',
        'ping': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
        'aurora-1': 'aurora-1 15s ease-in-out infinite',
        'aurora-2': 'aurora-2 20s ease-in-out infinite',
        'aurora-3': 'aurora-3 25s ease-in-out infinite',
        'drift-1': 'drift-1 90s linear infinite',
        'drift-2': 'drift-2 120s linear infinite',
        'drift-3': 'drift-3 140s linear infinite',
        'pulse-soft': 'pulse-soft 8s ease-in-out infinite',
        'shimmer': 'shimmer 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #e94560, 0 0 10px #e94560, 0 0 15px #e94560' },
          '100%': { boxShadow: '0 0 10px #e94560, 0 0 20px #e94560, 0 0 30px #e94560' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(100px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(100px) rotate(-360deg)' },
        },
        'shooting-star': {
          '0%': { 
            transform: 'translateX(-100px) translateY(0px)',
            opacity: '1'
          },
          '50%': { 
            transform: 'translateX(calc(100vw + 100px)) translateY(100px)',
            opacity: '1'
          },
          '100%': { 
            transform: 'translateX(calc(100vw + 200px)) translateY(200px)',
            opacity: '0'
          }
        },
        'gradient': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        'ping': {
          '75%, 100%': {
            transform: 'scale(2)',
            opacity: '0'
          }
        },
        'aurora-1': {
          '0%, 100%': {
            transform: 'translateX(-10%) translateY(-5%) scale(1.1)',
            opacity: '0.8'
          },
          '50%': {
            transform: 'translateX(10%) translateY(5%) scale(1.2)',
            opacity: '1'
          }
        },
        'aurora-2': {
          '0%, 100%': {
            transform: 'translateX(5%) translateY(-10%) scale(1.05)',
            opacity: '0.6'
          },
          '50%': {
            transform: 'translateX(-5%) translateY(10%) scale(1.15)',
            opacity: '0.9'
          }
        },
        'aurora-3': {
          '0%, 100%': {
            transform: 'translateX(-15%) translateY(5%) scale(1.08)',
            opacity: '0.7'
          },
          '50%': {
            transform: 'translateX(15%) translateY(-5%) scale(1.12)',
            opacity: '0.8'
          }
        },
        'drift-1': {
          '0%': { transform: 'translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'translate3d(12px, 6px, 0px)' },
          '100%': { transform: 'translate3d(0px, 0px, 0px)' }
        },
        'drift-2': {
          '0%': { transform: 'translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'translate3d(-10px, 4px, 0px)' },
          '100%': { transform: 'translate3d(0px, 0px, 0px)' }
        },
        'drift-3': {
          '0%': { transform: 'translate3d(0px, 0px, 0px)' },
          '50%': { transform: 'translate3d(8px, -6px, 0px)' },
          '100%': { transform: 'translate3d(0px, 0px, 0px)' }
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.35' }
        },
        'shimmer': {
          '0%, 100%': { opacity: '0.18' },
          '50%': { opacity: '0.35' }
        },

      }
    },
  },
  plugins: [],
}

