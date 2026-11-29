import type { Config } from 'tailwindcss'

// 语义色统一走 CSS 变量（assets/css/main.css），深色模式只需切换 .dark 上的变量
export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './app.vue',
    './error.vue',
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
    './utils/**/*.ts'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#effefb',
          100: '#c8fff2',
          200: '#91fee7',
          300: '#52f6da',
          400: '#1fe0c7',
          500: '#06c4ae',
          600: '#009e8e',
          700: '#027e73',
          800: '#07645d',
          900: '#0a534e'
        },
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)'
      },
      borderRadius: {
        xl2: '1rem'
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'PingFang SC',
          'Microsoft YaHei',
          'sans-serif'
        ]
      }
    }
  }
}
