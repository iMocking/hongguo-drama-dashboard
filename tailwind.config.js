/** @type {import('tailwindcss').Config} */
// 红果短剧驾驶舱 - 金棕系深色主题
export default {
  content: ['./index.html', './src/**/*.{js,html}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--hg-background)',
        foreground: 'var(--hg-foreground)',
        card: 'var(--hg-card)',
        'card-foreground': 'var(--hg-card-foreground)',
        popover: 'var(--hg-popover)',
        'popover-foreground': 'var(--hg-popover-foreground)',
        primary: 'var(--hg-primary)',
        'primary-foreground': 'var(--hg-primary-foreground)',
        muted: 'var(--hg-muted)',
        'muted-foreground': 'var(--hg-muted-foreground)',
        border: 'var(--hg-border)',
        input: 'var(--hg-input)',
        ring: 'var(--hg-ring)'
      },
      borderRadius: {
        sm: 'var(--hg-radius-sm)',
        md: 'var(--hg-radius-md)',
        lg: 'var(--hg-radius-lg)'
      },
      boxShadow: {
        glow: 'var(--hg-shadow-glow)'
      },
      fontFamily: {
        sans: '"HarmonyOS_Sans_SC", system-ui, sans-serif',
        mono: '"HarmonyOS_Sans_SC", "SF Mono", "Consolas", monospace'
      }
    }
  },
  plugins: []
};
