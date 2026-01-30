/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            keyframes: {
                'in-left': {
                    '0%': { transform: 'translateX(-100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 }
                },
                'in-right': {
                    '0%': { transform: 'translateX(100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0)', opacity: 1 }
                },
                'in-top': {
                    '0%': { transform: 'translateY(-20px)', opacity: 0 },
                    '100%': { transform: 'translateY(0)', opacity: 1 }
                },
                'zoom-in': {
                    '0%': { transform: 'scale(0.95)', opacity: 0 },
                    '100%': { transform: 'scale(1)', opacity: 1 }
                }
            },
            animation: {
                'in-left': 'in-left 0.5s ease-out',
                'in-right': 'in-right 0.5s ease-out',
                'in-top': 'in-top 0.5s ease-out',
                'zoom-in': 'zoom-in 0.3s ease-out'
            }
        },
    },
    plugins: [],
}
