// Theme constants for consistent design
export const theme = {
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
    slate: {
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
    }
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  },
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
  },
  spacing: {
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  }
};

export const motivationalMessages = [
  "🎉 Nice! You're building momentum.",
  "🚀 Keep it up! You're on the right path!",
  "✨ Progress feels good, right?",
  "🌟 Another step closer to your goal!",
  "💪 You're doing great! Keep going!",
  "🎯 Focused learning pays off!"
];

export const getRandomMotivationalMessage = () => {
  return motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
};