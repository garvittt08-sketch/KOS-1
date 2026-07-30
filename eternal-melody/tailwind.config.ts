import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/scenes/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette
        void: '#000000',
        deep: '#030308',
        cosmos: '#06060f',
        midnight: '#0a0a1a',
        nebula: '#0d0d24',
        // Accent palette
        aurora: {
          violet: '#7c3aed',
          purple: '#9333ea',
          pink: '#ec4899',
          rose: '#f43f5e',
          cyan: '#06b6d4',
          blue: '#3b82f6',
          indigo: '#6366f1',
          teal: '#14b8a6',
        },
        // Gold / premium
        gold: {
          light: '#ffd700',
          DEFAULT: '#c9a84c',
          dark: '#b8860b',
          pale: '#f5e6a3',
        },
        // Glass
        glass: {
          white: 'rgba(255,255,255,0.05)',
          light: 'rgba(255,255,255,0.08)',
          medium: 'rgba(255,255,255,0.12)',
          heavy: 'rgba(255,255,255,0.18)',
          border: 'rgba(255,255,255,0.1)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        accent: ['var(--font-accent)', 'cursive'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '1' }],
        '11xl': ['12rem', { lineHeight: '1' }],
        '12xl': ['14rem', { lineHeight: '1' }],
      },
      backgroundImage: {
        'aurora-1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'aurora-2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'aurora-3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'aurora-4': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'cosmic':   'radial-gradient(ellipse at center, #1a0533 0%, #000000 70%)',
        'nebula-bg':'radial-gradient(ellipse at 20% 50%, #16213e 0%, #0f3460 30%, #533483 60%, #000 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #f5e6a3 0%, #c9a84c 50%, #b8860b 100%)',
        'rose-glow': 'radial-gradient(ellipse at center, rgba(244,63,94,0.3) 0%, transparent 70%)',
        'violet-glow': 'radial-gradient(ellipse at center, rgba(124,58,237,0.3) 0%, transparent 70%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0,0,0,0.37), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glass-lg': '0 25px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
        'glow-rose': '0 0 30px rgba(244,63,94,0.5), 0 0 60px rgba(244,63,94,0.2)',
        'glow-violet': '0 0 30px rgba(124,58,237,0.5), 0 0 60px rgba(124,58,237,0.2)',
        'glow-cyan': '0 0 30px rgba(6,182,212,0.5), 0 0 60px rgba(6,182,212,0.2)',
        'glow-gold': '0 0 30px rgba(201,168,76,0.5), 0 0 60px rgba(201,168,76,0.2)',
        'inner-glow': 'inset 0 0 30px rgba(255,255,255,0.05)',
        'bloom': '0 0 80px rgba(244,63,94,0.3), 0 0 120px rgba(124,58,237,0.2), 0 0 200px rgba(6,182,212,0.1)',
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px',
        '5xl': '100px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse': 'spinReverse 15s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'shooting-star': 'shootingStar 3s ease-in-out infinite',
        'aurora-shift': 'auroraShift 8s ease-in-out infinite alternate',
        'morph': 'morph 8s ease-in-out infinite',
        'wave': 'wave 2.5s ease-in-out infinite',
        'petal-fall': 'petalFall 8s linear infinite',
        'heart-float': 'heartFloat 4s ease-in-out infinite',
        'typewriter': 'typewriter 3s steps(30) forwards',
        'cursor-blink': 'cursorBlink 1s step-end infinite',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-down': 'slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'scale-in': 'scaleIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-up': 'revealUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'blur-in': 'blurIn 1s ease forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'equalizer': 'equalizer 1.2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 20px currentColor' },
          '50%': { opacity: '1', boxShadow: '0 0 60px currentColor, 0 0 100px currentColor' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        shootingStar: {
          '0%': { transform: 'translateX(-100px) translateY(-100px)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateX(calc(100vw + 100px)) translateY(calc(100vh + 100px))', opacity: '0' },
        },
        auroraShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '25%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '50%': { borderRadius: '50% 60% 30% 60% / 30% 60% 70% 40%' },
          '75%': { borderRadius: '70% 30% 50% 50% / 30% 30% 70% 70%' },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(2)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-100px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '90%': { opacity: '0.6' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        heartFloat: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(-40px) scale(1.1)', opacity: '1' },
          '100%': { transform: 'translateY(-80px) scale(0.8)', opacity: '0' },
        },
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(60px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-60px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.8)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        revealUp: {
          from: { clipPath: 'inset(100% 0 0 0)', opacity: '0' },
          to: { clipPath: 'inset(0% 0 0 0)', opacity: '1' },
        },
        blurIn: {
          from: { filter: 'blur(20px)', opacity: '0' },
          to: { filter: 'blur(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        equalizer: {
          '0%': { transform: 'scaleY(0.3)' },
          '100%': { transform: 'scaleY(1)' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      screens: {
        'xs': '375px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
};

export default config;
