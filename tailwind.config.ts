import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './containers/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      listStyleType: {
        check: 'var(--check)',
        cross: 'var(--cross)',
      },
      screens: {
        xsm: '380px',
        '3xl': '1920px',
      },
      fontFamily: {
        sans: ['var(--font-poppins)'],
      },
      colors: {
        primary: '#3664FD',
        'primary-light': '#E6EFFF',
        'bg-base': '#E9F6F1',
        secondary: '#22C58B',
        'aitherapy-chat-bg': '#E6EBFF',
        'light-base': '#F4F6FC',
        'input-bg': '#4F80FB08',
        'infobox-bg': '#547BFD1A',
        'border-dark': '#09162E',
        'dark-text': '#2B2A35',
        'light-text': '#706E81',
        card: '#F7F7F7',
        'gray-link': '#B3B3B3',
        'gray-light': '#E2E7F0',
      },
      padding: {
        'global-x-sm': '2rem',
        'global-x-lg': '5.5rem',
        'global-x-xl': '10rem',
        'global-y': '3rem',
      },
      backgroundImage: {
        'auth-decoration': "url('/auth-decoration.svg')",
        'welcome-bg': "url('/welcome-bg.svg')",
        'chat-bg': "url('/chat-bg.png')",
      },
      keyframes: {
        slideDown: {
          '0%': {
            height: '0',
            opacity: '0',
          },
          '100%': {
            height: 'var(--radix-accordion-content-height)',
            opacity: '1',
          },
        },
        slideUp: {
          '0%': {
            height: 'var(--radix-accordion-content-height)',
            opacity: '1',
          },
          '100%': {
            height: '0',
            opacity: '0',
          },
        },
      },
    },
  },
  // plugins: [require('daisyui'), require('@tailwindcss/typography')],
  // daisyui: {
  //   themes: [
  //     {
  //       aitherapy: {
  //         primary: '#3664FD',
  //         white: '#FFFFFF',
  //       },
  //     },
  //   ],
  // },
};
export default config;
