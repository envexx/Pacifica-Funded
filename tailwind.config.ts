import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        // Brand
        bull: '#22c55e',
        bear: '#ef4444',
        warn: '#f59e0b',
        pacifica: '#06b6d4',
        teal: {
          DEFAULT: '#06d6c4',
          50: 'rgba(6,214,196,0.05)',
          100: 'rgba(6,214,196,0.1)',
          200: 'rgba(6,214,196,0.2)',
          300: 'rgba(6,214,196,0.3)',
          400: 'rgba(6,214,196,0.4)',
          500: '#06d6c4',
          glow: 'rgba(6,214,196,0.15)',
        },
      },

      fontFamily: {
        sans:    ['Satoshi', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'system-ui', 'sans-serif'],
        body:    ['Satoshi', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Menlo', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },

      backgroundImage: {
        'hero-mesh':
          'radial-gradient(ellipse 100% 60% at 50% -5%, rgba(6,214,196,0.18) 0%, transparent 55%), radial-gradient(ellipse 40% 30% at 20% 30%, rgba(6,180,212,0.08) 0%, transparent 50%)',
        'teal-radial':
          'radial-gradient(circle at center, rgba(6,214,196,0.15) 0%, transparent 70%)',
        'card-shine':
          'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
        'gradient-teal':
          'linear-gradient(135deg, #06d6c4 0%, #0ff4fc 50%, #38bdf8 100%)',
        'gradient-dark':
          'linear-gradient(180deg, rgba(6,214,196,0.08) 0%, transparent 100%)',
      },

      boxShadow: {
        'teal-sm': '0 0 8px rgba(6,214,196,0.3)',
        'teal-md': '0 0 20px rgba(6,214,196,0.25), 0 0 60px rgba(6,214,196,0.1)',
        'teal-lg': '0 0 40px rgba(6,214,196,0.3), 0 0 80px rgba(6,214,196,0.15)',
        'card': '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        'card-hover': '0 4px 24px rgba(0,0,0,0.4), 0 0 20px rgba(6,214,196,0.06)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },

      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(6,214,196,0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(6,214,196,0.5), 0 0 48px rgba(6,214,196,0.15)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'flash-green': {
          '0%,100%': { background: 'transparent' },
          '50%': { background: 'rgba(34,197,94,0.1)' },
        },
        'flash-red': {
          '0%,100%': { background: 'transparent' },
          '50%': { background: 'rgba(239,68,68,0.1)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'slide-down': {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'dots-blink': {
          '0%, 80%, 100%': { opacity: '0' },
          '40%': { opacity: '1' },
        },
      },

      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        shimmer: 'shimmer 2.5s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        'fade-up': 'fade-up 0.5s ease-out forwards',
        'fade-in': 'fade-in 0.3s ease-out forwards',
        'gradient-x': 'gradient-x 3s ease infinite',
        marquee: 'marquee 25s linear infinite',
        'flash-green': 'flash-green 0.4s ease-in-out',
        'flash-red': 'flash-red 0.4s ease-in-out',
        'scale-in': 'scale-in 0.2s ease-out forwards',
        'slide-down': 'slide-down 0.2s ease-out forwards',
        'spin-slow': 'spin-slow 8s linear infinite',
        'dots-blink': 'dots-blink 1.4s infinite ease-in-out',
      },

      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
