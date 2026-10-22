/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        grapeBrown: {
          900: '#230E16',
          800: '#331520',
          DEFAULT: '#3E1D27',
          warm: '#4A232E',
          700: '#562B37',
          600: '#6A3745',
          500: '#83495A',
          400: '#A16073',
          border: 'rgba(74, 35, 46, 0.25)',
        },
        offWhite: {
          DEFAULT: '#FAF7F2',
          silk: '#FDFBF7',
          warm: '#F5EFE6',
          cream: '#EFE6D7',
          card: '#FFFDF9',
          border: 'rgba(215, 200, 182, 0.6)',
        },
        ivory: {
          DEFAULT: '#FAF7F2',
          soft: '#FDFBF7',
          deep: '#F2E8DC',
          border: '#E3D7C5',
        },
        gold: {
          DEFAULT: '#C9A24B',
          antique: '#B68E37',
          light: '#F7DF94',
          bright: '#FFEAA7',
          dark: '#9B7423',
          border: 'rgba(201, 162, 75, 0.4)',
        },
        ink: {
          DEFAULT: '#26151B',
          muted: '#5A464C',
          soft: '#786369',
        },
        nearBlack: '#0B0506',
      },
      fontFamily: {
        marcellus: ['Marcellus', 'serif'],
        cormorant: ['Cormorant Garamond', 'serif'],
        cinzel: ['Cinzel', 'serif'],
        cinzelDec: ['Cinzel Decorative', 'cursive'],
        script: ['Alex Brush', 'cursive'],
        vibes: ['Great Vibes', 'cursive'],
      },
      letterSpacing: {
        widestLg: '0.26em',
        widestXl: '0.34em',
        widest2xl: '0.4em',
      },
      boxShadow: {
        'soft-card': '0 10px 30px rgba(62, 29, 39, 0.06)',
        'elevated-card': '0 15px 35px rgba(62, 29, 39, 0.1)',
        'gold-glow': '0 0 20px rgba(201, 162, 75, 0.35)',
        'wax-seal': '0 6px 18px rgba(35, 14, 22, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.25)',
      },
      animation: {
        'kenburns': 'kenburns 24s ease-in-out infinite alternate',
        'pulse-down': 'pulse-down 2.2s ease-in-out infinite',
        'gentle-float': 'gentle-float 2.5s ease-in-out infinite',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'pulse-down': {
          '0%, 100%': { opacity: '0.3', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(6px)' },
        },
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0)', boxShadow: '0 4px 15px rgba(0,0,0,0.15)' },
          '50%': { transform: 'translateY(4px)', boxShadow: '0 10px 25px rgba(197, 154, 63, 0.35)' },
        },
      },
    },
  },
  plugins: [],
}
