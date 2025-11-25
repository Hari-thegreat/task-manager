module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          300: '#9f7aea',
          500: '#7c3aed',
          700: '#4c1d95'
        },
        success: '#34d399', // emerald-400
        warning: '#f59e0b', // amber-500
        danger: '#ef4444'   // rose-500
      },
      fontFamily: {
        poppins: ['Poppins', 'ui-sans-serif', 'system-ui'],
        inter: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(2,6,23,0.08)'
      }
    },
  },
  plugins: [],
}
