module.exports = {
  content: ["./pages/*.{html,js}", "./index.html"],
  theme: {
    extend: {
      colors: {
        
        primary: {
          DEFAULT: "#3522DC", 
          50: "#F5F3FF", 
          100: "#EDE9FE", 
          200: "#DDD6FE", 
          300: "#C4B5FD", 
          400: "#A78BFA", 
          500: "#8B5CF6", 
          600: "#7C3AED", 
          700: "#3522DC", 
          800: "#5B21B6", 
          900: "#4C1D95", 
        },
        
        secondary: {
          DEFAULT: "#5D4EE3", 
          50: "#F5F3FF", 
          100: "#EDE9FE", 
          200: "#DDD6FE", 
          300: "#C4B5FD", 
          400: "#A78BFA", 
          500: "#8B5CF6", 
          600: "#5D4EE3", 
          700: "#6D28D9", 
          800: "#5B21B6", 
          900: "#4C1D95", 
        },
        
        accent: {
          DEFAULT: "#AB3BF4", 
          50: "#FAF5FF", 
          100: "#F3E8FF", 
          200: "#E9D5FF", 
          300: "#D8B4FE", 
          400: "#C084FC", 
          500: "#AB3BF4", 
          600: "#9333EA", 
          700: "#7E22CE", 
          800: "#6B21A8", 
          900: "#581C87", 
        },
        
        background: "#FFFFFF", 
        surface: {
          DEFAULT: "#F8F9FA", 
          100: "#F3F4F6", 
          200: "#E5E7EB", 
          300: "#D1D5DB", 
        },
        
        text: {
          primary: "#231F20", 
          secondary: "#797778", 
          tertiary: "#9CA3AF", 
          inverse: "#FFFFFF", 
        },
        
        success: {
          DEFAULT: "#10B981", 
          50: "#ECFDF5", 
          100: "#D1FAE5", 
          500: "#10B981", 
          600: "#059669", 
        },
        warning: {
          DEFAULT: "#F59E0B", 
          50: "#FFFBEB", 
          100: "#FEF3C7", 
          500: "#F59E0B", 
          600: "#D97706", 
        },
        error: {
          DEFAULT: "#EF4444", 
          50: "#FEF2F2", 
          100: "#FEE2E2", 
          500: "#EF4444", 
          600: "#DC2626", 
        },
        
        border: {
          DEFAULT: "#E5E7EB", 
          light: "#F3F4F6", 
          dark: "#D1D5DB", 
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
        'heading': ['2rem', { lineHeight: '1.3', fontWeight: '600' }],
        'subheading': ['1.5rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body': ['1rem', { lineHeight: '1.6', fontWeight: '400' }],
        'caption': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
      },
      boxShadow: {
        'primary': '0 4px 20px rgba(53, 34, 220, 0.08)',
        'light': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'medium': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'large': '0 10px 25px rgba(0, 0, 0, 0.1)',
        'card': '0 4px 20px rgba(53, 34, 220, 0.08)',
        'card-hover': '0 10px 25px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'hero-reveal': 'heroReveal 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        heroReveal: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '600': '600ms',
      },
      transitionTimingFunction: {
        'out': 'ease-out',
        'in-out': 'ease-in-out',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [],
}

