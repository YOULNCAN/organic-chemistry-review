/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F4EC',
        ivory: '#FCFBF7',
        sand: '#EFECE2',
        ink: '#1E2421',
        graphite: '#535C56',
        forest: '#1B4D3E',
        prussian: '#1E4E79',
        terracotta: '#B84A39',
        ochre: '#B47B2B',
        hairline: '#DFDBD0',
      },
      fontFamily: {
        serif: [
          '"Source Han Serif SC"',
          '"Noto Serif SC"',
          '"Songti SC"',
          '"STSong"',
          'serif',
        ],
        sans: [
          '"PingFang SC"',
          '"Microsoft YaHei UI"',
          '"Noto Sans SC"',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          '"Cascadia Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      boxShadow: {
        paper: '0 2px 8px rgba(30, 36, 33, 0.04)',
        'paper-lg': '0 6px 20px rgba(30, 36, 33, 0.07)',
      },
    },
  },
  plugins: [],
};
