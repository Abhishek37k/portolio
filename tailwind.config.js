/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: "#0f172a", // Slate-900 (Dark background)
                secondary: "#1e293b", // Slate-800 (Cards)
                accent: "#38bdf8", // Sky-400 (Highlight)
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
