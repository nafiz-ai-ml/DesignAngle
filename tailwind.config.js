/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#171923',
          light: '#232736',
          deep: '#0D0F14',
        },
        paper: {
          DEFAULT: '#F7F7F4',
          dark: '#0B0D13',
          card: '#FFFFFF',
          cardDark: '#131620',
          subtle: '#EFEFE9',
          subtleDark: '#1A1E2B'
        },
        muted: {
          DEFAULT: '#686D78',
          light: '#8E94A0',
          dark: '#9BA3B2',
        },
        border: {
          DEFAULT: '#E4E5E8',
          dark: '#232838',
        },
        accent: {
          DEFAULT: '#5B5CE2',
          hover: '#4748C7',
          light: '#EEF0FF',
          dark: '#8183F8',
          glow: 'rgba(91, 92, 226, 0.28)',
        },
        success: '#18794E',
        warning: '#D97706',
        error: '#B42318',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'floatSlow 8s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 4.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.4s infinite linear',
        'marquee': 'marquee 30s linear infinite',
        'fade-in': 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-6deg)' },
          '50%': { transform: 'translateY(-10px) rotate(-3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(6deg)' },
          '50%': { transform: 'translateY(8px) rotate(3deg)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-150%)' },
          '100%': { transform: 'translateX(250%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'subtle': '0 1px 2px rgba(23, 25, 35, 0.04), 0 4px 12px rgba(23, 25, 35, 0.03)',
        'tactile': '0 2px 4px rgba(23, 25, 35, 0.04), 0 10px 28px -6px rgba(23, 25, 35, 0.08)',
        'elevated': '0 18px 45px -12px rgba(23, 25, 35, 0.12), 0 4px 14px -2px rgba(23, 25, 35, 0.04)',
        'elevated-dark': '0 20px 50px -12px rgba(0, 0, 0, 0.6), 0 4px 16px -2px rgba(0, 0, 0, 0.35)',
        'accent-glow': '0 8px 28px -4px rgba(91, 92, 226, 0.42)',
        'pill': '0 4px 20px -2px rgba(23, 25, 35, 0.08), 0 0 0 1px rgba(23, 25, 35, 0.05)',
      },
      maxWidth: {
        'content': '1220px',
        'reading': '720px',
      }
    },
  },
  plugins: [],
}
