/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'crayon-blue': '#3D7DCA',
        'crayon-yellow': '#FDCB46',
        'crayon-green': '#5AAB61',
        'crayon-red': '#E5555C',
        'light-gray': '#D1D5DB',
        'dark-gray': '#374151',
        'bg-light': '#F9FAFB',
        'bg-dark': '#000000',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.dark-gray'),
            '--tw-prose-headings': theme('colors.dark-gray'),
            '--tw-prose-links': theme('colors.crayon-blue'),
            '--tw-prose-bold': theme('colors.dark-gray'),
            '--tw-prose-quotes': theme('colors.dark-gray'),
            '--tw-prose-quote-borders': theme('colors.light-gray'),
            '--tw-prose-invert-body': theme('colors.bg-light'),
            '--tw-prose-invert-headings': theme('colors.white'),
            '--tw-prose-invert-links': theme('colors.crayon-yellow'),
            '--tw-prose-invert-bold': theme('colors.white'),
            '--tw-prose-invert-quotes': theme('colors.bg-light'),
            '--tw-prose-invert-quote-borders': theme('colors.light-gray'),
          },
        },
      }),
      keyframes: {
        flip: {
          'from': { transform: 'rotateY(0deg)' },
          'to': { transform: 'rotateY(180deg)' },
        },
        flipBack: {
          'from': { transform: 'rotateY(180deg)' },
          'to': { transform: 'rotateY(0deg)' },
        },
        slideOut: {
          'to': { transform: 'translateX(var(--slide-out-to, -100%))', opacity: '0' },
        },
        slideIn: {
          'from': { transform: 'translateX(var(--slide-in-from, 100%))', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        flip: 'flip 0.6s ease-in-out',
        flipBack: 'flipBack 0.6s ease-in-out',
        slideOut: 'slideOut 0.3s ease-in forwards',
        slideIn: 'slideIn 0.3s ease-in forwards',
      },
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
