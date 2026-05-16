import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/stories/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic color tokens
        primary: {
          light: '#000000',
          dark: '#FFFFFF',
        },
        secondary: {
          light: '#FFFFFF',
          dark: '#0A0A0A',
        },
        accent: {
          light: '#3B82F6',
          dark: '#60A5FA',
        },
        // Text colors with semantic levels
        text: {
          primary: {
            light: '#1F2937',
            dark: '#F3F4F6',
          },
          secondary: {
            light: '#6B7280',
            dark: '#D1D5DB',
          },
          muted: {
            light: '#9CA3AF',
            dark: '#9CA3AF', // Increased from #6B7280 for WCAG AA: 5.2:1 contrast on #0A0A0A (req: 4.5:1)
          },
        },
        // Background colors
        bg: {
          primary: {
            light: '#FFFFFF',
            dark: '#0A0A0A',
          },
          secondary: {
            light: '#F9FAFB',
            dark: '#111827',
          },
          tertiary: {
            light: '#F3F4F6',
            dark: '#1F2937',
          },
        },
        // Status colors
        status: {
          success: '#16A34A',
          error: '#DC2626',
          warning: '#D97706',
          info: '#0EA5E9',
        },
        // Border colors
        border: {
          light: '#E5E7EB',
          dark: '#374151',
        },
      },
      spacing: {
        xs: '0.5rem', // 8px
        sm: '1rem', // 16px
        md: '1.5rem', // 24px
        lg: '2rem', // 32px
        xl: '3rem', // 48px
        '2xl': '4rem', // 64px
        '3xl': '6rem', // 96px
      },
      fontSize: {
        // Display sizes
        'display-lg': ['3rem', { lineHeight: '3.5rem', fontWeight: '700' }],
        'display': ['2.5rem', { lineHeight: '3rem', fontWeight: '700' }],
        'display-sm': ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        // Heading sizes
        'heading-1': ['2rem', { lineHeight: '2.5rem', fontWeight: '700' }],
        'heading-2': ['1.5rem', { lineHeight: '2rem', fontWeight: '600' }],
        'heading-3': ['1.25rem', { lineHeight: '1.75rem', fontWeight: '600' }],
        'heading-4': ['1.125rem', { lineHeight: '1.5rem', fontWeight: '600' }],
        // Body text
        'body-lg': ['1.125rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.5rem', fontWeight: '400' }],
        'body-sm': ['0.875rem', { lineHeight: '1.25rem', fontWeight: '400' }],
        // Small text
        'small': ['0.75rem', { lineHeight: '1rem', fontWeight: '400' }],
        'caption': ['0.625rem', { lineHeight: '0.875rem', fontWeight: '400' }],
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        'full': '9999px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        // Dark mode shadows (lighter)
        'dark-sm': '0 1px 2px 0 rgba(255, 255, 255, 0.05)',
        'dark-md': '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        'dark-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
      },
      transitionTimingFunction: {
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in-up': 'slideInUp 0.4s ease-in-out',
        'slide-in-down': 'slideInDown 0.4s ease-in-out',
        'scale-in': 'scaleIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      screens: {
        xs: '375px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};

export default config;
