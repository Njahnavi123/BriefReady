/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        indigo: {50:'#ecfeff',100:'#d5f9fa',200:'#aeeff1',300:'#7fe3e6',400:'#4fd1d6',500:'#1fb5bd',600:'#0f7f8a',700:'#0b6770',800:'#0c525a',900:'#0d444b',950:'#052c32'},
        blue: {50:'#ecfeff',100:'#d5f9fa',200:'#aeeff1',300:'#7fe3e6',400:'#4fd1d6',500:'#1fb5bd',600:'#0f7f8a',700:'#0b6770',800:'#0c525a',900:'#0d444b',950:'#052c32'},
        sky: {50:'#ecfeff',100:'#d5f9fa',200:'#aeeff1',300:'#7fe3e6',400:'#4fd1d6',500:'#1fb5bd',600:'#0f7f8a',700:'#0b6770',800:'#0c525a',900:'#0d444b',950:'#052c32'},
        slate: {50:'#f1f8f9',100:'#e2eff1',200:'#c8dfe2',300:'#b0cdd2',400:'#8aadb3',500:'#648a91',600:'#3f6770',700:'#25505a',800:'#1a3d46',900:'#0c252c',950:'#06181d'},
        midnight: {
          bg: '#06181D',
          card: '#0C252C',
          elevated: '#12323A',
          border: '#1D434C',
          indigo: '#0F7F8A',
          teal: '#14B8A6',
        },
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
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        card: '0 1px 0 rgba(255, 255, 255, 0.03) inset, 0 8px 24px -8px rgba(0, 0, 0, 0.45)',
        'card-hover': '0 1px 0 rgba(255, 255, 255, 0.06) inset, 0 12px 30px -10px rgba(45, 212, 206, 0.22)',
        modal: '0 24px 64px -12px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(148, 163, 184, 0.12)',
        primary: '0 1px 2px rgba(0, 0, 0, 0.3), 0 6px 18px -6px rgba(45, 212, 206, 0.55)',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },
      animation: {
        'pulse-soft': 'pulse-soft 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
