/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Primary - Deep Maroon/Wine Red
                primary: {
                    50: '#fdf2f4',
                    100: '#fce7eb',
                    200: '#f9d0d9',
                    300: '#f4a8b8',
                    400: '#ec7591',
                    500: '#df4a6d',
                    600: '#c9305a',
                    700: '#8B2635', // Main primary
                    800: '#7a1f2e',
                    900: '#661c29',
                },
                // Secondary - Terracotta/Rust
                secondary: {
                    50: '#fdf6f3',
                    100: '#faeae3',
                    200: '#f5d4c6',
                    300: '#edb79e',
                    400: '#e39270',
                    500: '#d97548',
                    600: '#A0522D', // Main secondary
                    700: '#8b4526',
                    800: '#743a23',
                    900: '#5f3220',
                },
                // Neutral - Beige/Cream
                neutral: {
                    50: '#fdfcfb',
                    100: '#faf8f5',
                    200: '#f5f1ea',
                    300: '#ebe4d8',
                    400: '#ddd2c0',
                    500: '#cbbaa4',
                    600: '#b39d82',
                    700: '#8B7355',
                    800: '#6b5a45',
                    900: '#4a3f30',
                },
                // Accent - Muted Gold
                accent: {
                    50: '#fefce8',
                    100: '#fef9c3',
                    200: '#fef08a',
                    300: '#fde047',
                    400: '#D4AF37', // Main accent
                    500: '#b8941f',
                    600: '#9a7a1a',
                    700: '#7c5f19',
                    800: '#654c1a',
                    900: '#4d3a17',
                },
            },
            fontFamily: {
                serif: ['Playfair Display', 'Georgia', 'serif'],
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Cormorant Garamond', 'serif'],
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'soft': '0 2px 15px -3px rgba(139, 38, 53, 0.1), 0 4px 6px -2px rgba(139, 38, 53, 0.05)',
                'soft-lg': '0 10px 40px -10px rgba(139, 38, 53, 0.15), 0 2px 10px -2px rgba(139, 38, 53, 0.05)',
                'inner-soft': 'inset 0 2px 4px 0 rgba(139, 38, 53, 0.06)',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-heritage': 'linear-gradient(135deg, #8B2635 0%, #A0522D 100%)',
                'pattern-paisley': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%238B2635\" fill-opacity=\"0.03\"%3E%3Cpath d=\"M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
