/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#3b82f6', // Professional Royal Blue
                secondary: '#64748b', // Slate-500
                accent: '#8b5cf6', // Violet-500 for gradients
                dark: '#1e293b', // Slate-800
                light: '#f8fafc', // Slate-50
                'light-hover': '#f1f5f9',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Poppins', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
                'card': '0 10px 15px -3px rgba(0, 0, 0, 0.03), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
                'glow': '0 0 15px rgba(59, 130, 246, 0.5)',
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                'gradient-subtle': 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)',
            }
        },
    },
    plugins: [],
}
