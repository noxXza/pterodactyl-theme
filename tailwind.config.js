const colors = require('tailwindcss/colors');

const gray = {
    50: 'hsl(250, 30%, 96%)',
    100: 'hsl(250, 22%, 90%)',
    200: 'hsl(250, 18%, 80%)',
    300: 'hsl(250, 14%, 64%)',
    400: 'hsl(250, 12%, 50%)',
    500: 'hsl(251, 16%, 36%)',
    600: 'hsl(252, 22%, 26%)',
    700: 'hsl(253, 28%, 19%)',
    800: 'hsl(254, 34%, 13%)',
    900: 'hsl(255, 40%, 8%)',
};

// Accent ala Nebula (violet/ungu)
const primary = {
    50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa',
    500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95',
};

module.exports = {
    content: [
        './resources/scripts/**/*.{js,ts,tsx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                header: ['"IBM Plex Sans"', '"Roboto"', 'system-ui', 'sans-serif'],
            },
            colors: {
                black: '#07040f',
                // "primary" and "neutral" are deprecated, prefer the use of "blue" and "gray"
                // in new code.
                primary: primary,
                blue: primary,
                gray: gray,
                neutral: gray,
                cyan: colors.cyan,
            },
            fontSize: {
                '2xs': '0.625rem',
            },
            transitionDuration: {
                250: '250ms',
            },
            borderColor: theme => ({
                default: theme('colors.neutral.400', 'currentColor'),
            }),
        },
    },
    plugins: [
        require('@tailwindcss/line-clamp'),
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
    ]
};
