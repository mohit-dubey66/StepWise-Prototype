/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: '#f8f7ff',
          100: '#f0edff',
          200: '#e4deff',
          300: '#d1c4ff',
          400: '#b8a0ff',
          500: '#9d7bff',
          600: '#8b5cf6',
          700: '#7c3aed',
          800: '#6d28d9',
          900: '#5b21b6',
        },
        sage: {
          50: '#f7f9f7',
          100: '#eff3ef',
          200: '#dde6dd',
          300: '#c4d4c4',
          400: '#a3bfa3',
          500: '#7fa67f',
          600: '#6b8e6b',
          700: '#5a7a5a',
          800: '#4a634a',
          900: '#3d523d',
        },
        powder: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
    },
  },
  plugins: [],
};
