// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./index.html', './src/**/*.{ts,tsx}'],
	theme: {
		extend: {
			colors: {
				brand: {
					50: '#eef6ff',
					100: '#dbeafe',
					200: '#bfdbfe',
					500: '#3b82f6',
					700: '#1d4ed8',
				},
			},
		},
	},
	plugins: [],
};