/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kea-blue': '#0A2540',
        'kea-green': '#10B981',
        'kea-cyan': '#00B4D8',
        'kea-orange': '#FF6B00',
        'kea-gray': '#64748B',
        // Tokens do redesign (prefixo kl- para não colidir com a paleta padrão do Tailwind)
        kl: {
          navy: '#0A2540',
          ink: '#0B1B2E',
          body: '#3D4F63',
          muted: '#566779',
          soft: '#66778C',
          bg: '#FFFFFF',
          bg2: '#F6F9FC',
          line: '#E3E9F0',
          green: '#0E9F73',
          'green-b': '#12B886',
          'green-l': '#E6F8F1',
          blue: '#2459E0',
          'blue-l': '#EAF0FF',
          orange: '#E8650A',
          'orange-b': '#FF7A1A',
          'orange-l': '#FFF1E6',
          violet: '#6A4BF0',
          'violet-l': '#F1EDFF',
          yellow: '#B7791F',
          'yellow-l': '#FFF4D6',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '20px',
        block: '28px',
      },
      // Sombras do protótipo (--sh e --sh-lg)
      boxShadow: {
        kl: '0 1px 2px rgba(10,37,64,.06), 0 8px 24px -12px rgba(10,37,64,.12)',
        'kl-lg': '0 30px 60px -20px rgba(50,50,93,.25), 0 18px 36px -18px rgba(0,0,0,.3)',
      },
    },
  },
  plugins: [],
}
