export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#080A0F',
        surface: '#0F1117',
        'surface-2': '#161B24',
        border: 'rgba(255,255,255,0.07)',
        'border-active': 'rgba(45,212,191,0.4)',
        teal: {
          DEFAULT: '#2DD4BF',
          dim: '#1A8C7D',
          glow: 'rgba(45,212,191,0.15)',
        },
        indigo: {
          DEFAULT: '#818CF8',
          dim: '#4F46E5',
          glow: 'rgba(129,140,248,0.15)',
        },
        amber: {
          DEFAULT: '#FBBF24',
          dim: '#92400E',
          glow: 'rgba(251,191,36,0.12)',
        },
        muted: '#4B5563',
        'muted-text': '#6B7280',
        primary: '#F1F5F9',
        secondary: '#94A3B8',
        danger: '#F87171',
        success: '#34D399',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        sm: '3px',
        DEFAULT: '6px',
        lg: '10px',
      },
      boxShadow: {
        'teal-glow': '0 0 16px rgba(45,212,191,0.2)',
        'teal-glow-lg': '0 0 32px rgba(45,212,191,0.25)',
        'indigo-glow': '0 0 16px rgba(129,140,248,0.25)',
        'card': '0 1px 3px rgba(0,0,0,0.4)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.5)',
      },
      animation: {
        'scan': 'scan 1.8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
        'node-pulse': 'nodePulse 2s ease-in-out infinite',
        'fill-bar': 'fillBar 0.9s ease-out forwards',
        'fade-in': 'fadeIn 0.3s ease-out forwards',
        'slide-up': 'slideUp 0.25s ease-out forwards',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(129,140,248,0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(129,140,248,0.5)' },
        },
        nodePulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.15)' },
        },
        fillBar: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--target-width)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
