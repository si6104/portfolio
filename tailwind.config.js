export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Warm Earth Tones
        sand: {
          50: '#fdfaf6',
          100: '#f9f1e7',
          200: '#f3e4d0',
          300: '#e8d2b3',
          400: '#d9ba8f',
          500: '#c9a76d',
          600: '#b38d53',
          700: '#956f3f',
          800: '#7a5a35',
          900: '#65492d',
        },
        // Warm Orange (Sunrise)
        sunset: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Coral/Peach
        coral: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        // Natural Green
        moss: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Warm Dark (Not pure black)
        ink: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
        // Primary (Sunset alias)
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        // Secondary (Coral alias)
        secondary: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        // Accent (Moss alias)
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Dark Mode Colors (Inverted Ink)
        dark: {
          100: '#1c1917', // ink-900
          200: '#292524', // ink-800
          300: '#44403c', // ink-700
          400: '#57534e', // ink-600
          500: '#78716c', // ink-500
          600: '#a8a29e', // ink-400
          700: '#d6d3d1', // ink-300
          800: '#e7e5e4', // ink-200
          900: '#f5f5f4', // ink-100
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'warm-sm': '0 2px 8px rgba(251, 146, 60, 0.1)',
        'warm-md': '0 4px 16px rgba(251, 146, 60, 0.15)',
        'warm-lg': '0 8px 32px rgba(251, 146, 60, 0.2)',
        'warm-xl': '0 16px 48px rgba(251, 146, 60, 0.25)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-hover': '0 16px 48px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 30px rgba(251, 146, 60, 0.3)',
      },
      backgroundImage: {
        'gradient-warm': 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 50%, #fecdd3 100%)',
        'gradient-warm-dark': 'linear-gradient(135deg, #1c1917 0%, #292524 50%, #44403c 100%)',
        'gradient-sunset': 'linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fbbf24 100%)',
        'gradient-coral': 'linear-gradient(135deg, #fb7185 0%, #f97316 50%, #fbbf24 100%)',
      },
      animation: {
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
    },
  },
  plugins: [],
};
