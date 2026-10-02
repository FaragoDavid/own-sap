import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{tsx,ts,jsx,js}'],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0f172a',
          800: '#1e293b',
          700: '#334155',
          650: '#3d4f63',
        },
        sky: '#60a5fa',
        'sky-hover': '#3b82f6',
        silver: {
          50: '#f1f5f9',
          100: '#cbd5e1',
        },
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
        },
      },
    },
  },
} satisfies Config;
