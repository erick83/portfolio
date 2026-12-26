/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#e6e6e3',
        'paper-light': '#efefec',
        'paper-muted': '#dcdcd7',
        ink: '#16171a',
        'ink-secondary': '#45484f',
        'ink-muted': '#5b5e66',
        rule: '#c5c7c2',
        'rule-strong': '#9fa29c',
        signal: '#e04f26',
        'signal-hover': '#c9411b',
        'signal-fill': '#c43e18',
        'signal-fill-hover': '#a83312',
      },
      fontFamily: {
        display: ['"Cairo"', '"Hanken Grotesk"', 'sans-serif'],
        sans: ['"Hanken Grotesk"', '"Helvetica Neue"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      transitionTimingFunction: {
        spec: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
};
