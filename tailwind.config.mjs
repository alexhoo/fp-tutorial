/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,svelte,vue}'],
  theme: {
    extend: {
      colors: {
        bg:       '#0d0f14',
        surface:  '#13161e',
        border:   '#1e2330',
        muted:    '#4a5168',
        accent:   '#c8f542',
        teal:     '#42f5c8',
        orange:   '#f5a742',
        purple:   '#a78bfa',
        error:    '#f56042',
        bright:   '#eef0f8',
        dim:      '#c9cfe0',
      },
      fontFamily: {
        mono:  ['"DM Mono"', 'monospace'],
        serif: ['Fraunces', 'serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#c9cfe0',
            code: { color: '#42f5c8' },
          },
        },
      },
    },
  },
  plugins: [],
};
