import type { Config } from 'tailwindcss'

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Industrial/Technical palette
        'vmb-bg': '#f5f5f5',
        'vmb-text': '#1a1a1a',
        'vmb-border': '#d0d0d0',
        'vmb-accent': '#0066cc',
        'vmb-accent-light': '#e6f2ff',
        'vmb-success': '#00b341',
        'vmb-warning': '#ff9900',
        'vmb-danger': '#cc0000',
        'vmb-info': '#0066cc',
        'vmb-gray-50': '#f9f9f9',
        'vmb-gray-100': '#f0f0f0',
        'vmb-gray-300': '#d9d9d9',
        'vmb-gray-500': '#808080',
        'vmb-gray-700': '#4d4d4d',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
        md: '0 4px 8px rgba(0, 0, 0, 0.08)',
        lg: '0 8px 16px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
      }
    }
  },
  plugins: []
} satisfies Config
