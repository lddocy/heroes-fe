/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#730623',
          dark:    '#730623',
          mid:     '#A6055D',
          accent:  '#F2059F',
        },
        app: {
          surface:  '#F2F2F2',
          elevated: '#E8E8E8',
          border:   '#E0E0E0',
        },
        content: {
          primary:   '#0D0D0D',
          secondary: '#3D3D3D',
          muted:     '#9CA3AF',
        },
        status: {
          live:     '#22C55E',
          upcoming: '#F59E0B',
          info:     '#3B82F6',
          cancel:   '#EF4444',
        },
      },
    },
  },
  plugins: [],
}
