/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Handwritten feel for the companion's voice and captions.
        hand: ['"Caveat"', 'ui-rounded', 'cursive'],
        // Stamp / postcard headings.
        display: ['"Special Elite"', 'ui-monospace', 'monospace'],
        // Everything else.
        body: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Aged-paper background and ink tones.
        paper: '#f4ece0',
        ink: '#2e2a25',
        sepia: '#8c5e3c',
        stamp: '#b5432f',
        // Mood-of-the-day re-tints this via a CSS variable set at runtime.
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      rotate: {
        // Small tilts for Polaroids so the board feels hand-arranged.
        '1.5': '1.5deg',
        '2.5': '2.5deg',
      },
      boxShadow: {
        polaroid: '0 6px 16px rgba(46, 42, 37, 0.25)',
      },
    },
  },
  plugins: [],
}
