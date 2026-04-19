export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                verdict: {
                    green: '#22c55e',
                    orange: '#f97316',
                    red: '#ef4444',
                }
            }
        },
    },
    plugins: [],
}