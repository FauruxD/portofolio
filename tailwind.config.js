export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        charcoal: '#0b0b0c',
        graphite: '#141416',
        steel: '#7d7f85',
        silver: '#d8d8d8',
        mist: '#f2f2f2',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        silver: '0 24px 80px rgba(255, 255, 255, 0.07)',
      },
    },
  },
  plugins: [],
}
