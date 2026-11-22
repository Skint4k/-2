/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#1A110B',
          900: '#23160E',
          850: '#2A1C12',
          800: '#30211566',
          750: '#322217',
          700: '#3E2C1F',
          600: '#4E392A',
          500: '#5F4936',
        },
        sage: {
          DEFAULT: '#9BBCB7',
          dim: '#7FA39E',
          soft: '#B7D0CC',
        },
        blush: {
          DEFAULT: '#E8B6B9',
          dim: '#C99599',
          soft: '#F4CFD1',
          deep: '#D48F94',
        },
        cream: '#F5E9E2',
        muted: '#A8918A',
      },
      fontFamily: {
        display: ['"Unbounded"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(232,182,185,0.28)',
        sageglow: '0 0 28px rgba(155,188,183,0.22)',
        card: '0 18px 48px rgba(0,0,0,0.45)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        eq: { '0%,100%': { transform: 'scaleY(0.3)' }, '50%': { transform: 'scaleY(1)' } },
        spin360: { to: { transform: 'rotate(360deg)' } },
        rise: { '0%': { transform: 'translateY(0)', opacity: '0' }, '15%': { opacity: '1' }, '100%': { transform: 'translateY(-110px)', opacity: '0' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
        typing: { '0%,60%,100%': { transform: 'translateY(0)' }, '30%': { transform: 'translateY(-5px)' } },
        grainShift: {
          '0%,100%': { transform: 'translate(0,0)' },
          '20%': { transform: 'translate(-2%,2%)' },
          '40%': { transform: 'translate(2%,-1%)' },
          '60%': { transform: 'translate(-1%,-2%)' },
          '80%': { transform: 'translate(1%,2%)' },
        },
      },
      animation: {
        eq: 'eq 0.9s ease-in-out infinite',
        spin360: 'spin360 9s linear infinite',
        rise: 'rise 3.2s ease-out forwards',
        marquee: 'marquee 22s linear infinite',
        pulseDot: 'pulseDot 1.4s ease-in-out infinite',
        typing: 'typing 1.1s ease-in-out infinite',
        grainShift: 'grainShift 6s steps(8) infinite',
      },
    },
  },
  plugins: [],
};
