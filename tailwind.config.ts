import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary backgrounds
        'code-panel': '#2d2b55',
        'site-background': '#271B4C',
        'section-linter': '#D9D9D9',
        'section-python': '#1A1925',
        'python-panel': '#282c34',
        'section-vscode': '#526FFF',
        'section-typed': '#6E52C2',
        'typed-panel': '#16191d',
        'syntax-file-badge': '#224041',

        // Syntax highlighting - code
        'syntax-green': '#b1ff96',
        'syntax-pink': '#ff6892',
        'syntax-cyan': '#a3ffff',
        'syntax-light-cyan': '#9effff',
        'syntax-violet': '#bb73d2',
        'syntax-lime': '#98C379',
        'syntax-gold': '#e5c07b',
        'syntax-blue-cyan': '#54b2be',
        'syntax-red': '#da6a73',
        'syntax-light-blue': '#4bafef',
        'syntax-orange': '#d19a59',
        'syntax-comment': '#727272',
        'syntax-blue': '#5E84CD',
        'syntax-yellow': '#F0E16B',
        'syntax-cursor-blue': '#5266e6',

        // Accents
        'accent-orange': '#FFA448',
        'accent-green': '#5ad27a',
        'accent-green-dark': '#4baf66',
        'accent-orange-medium': '#b87635',

        // Borders & secondary
        'border-orange-dark': '#99612a',
        'border-bright-blue': '#5a64ff',

        // Buttons
        'btn-purple': '#4353a5',
        'btn-purple-hover': '#4b5ebb',

        // Shared colors and section accents
        'white': '#fff',
        'accent-teal': '#16B1B6',
        'accent-coral': '#F56B60',
        'fmt-file-badge': '#086a70',
        'builder-file-badge': '#a73e37',

        // VS Code preview
        'editor-panel': '#1b1e24',
        'editor-tab-bar': '#15171c',
        'editor-active-tab': '#242831',
        'editor-tab-indicator': '#a68aff',
        'editor-file-status': '#8ce3a7',
        'editor-tab-icon': '#dce1ea',
        'editor-foreground': '#c5cbd6',
        'editor-breadcrumb': '#b1b8c5',
        'editor-line-number': '#7e899e',
        'editor-active-line-number': '#d6dbe8',
        'editor-active-line': '#282e39',
        'editor-caret': '#a5cdff',
        'editor-menu': '#252931',
        'editor-menu-border': '#474f5e',
        'editor-menu-selection': '#364e74',
        'editor-menu-foreground': '#ccd2e0',
        'editor-menu-icon': '#c69af6',
        'editor-menu-selected-icon': '#bfddff',
        'editor-menu-match': '#96d4ff',
        'editor-menu-detail': '#c7d8f1',
        'editor-placeholder': '#375984',
        'editor-placeholder-outline': '#78a1d6',

        // VS Code preview syntax highlighting
        'editor-string': '#a7db8b',
        'editor-keyword': '#d698f9',
        'editor-function': '#79c3ff',
        'editor-inner-parenthesis': '#df9dff',
        'editor-parenthesis': '#ffcf74',
        'editor-import-alias': '#ffcb84',
        'editor-identifier': '#ff8895',
      },
    },
  },
  plugins: [],
} satisfies Config
