// src/lib/theme.ts
export const Theme = {
	get prefersDark(): boolean {
		if (typeof localStorage !== 'undefined') {
			const saved = localStorage.getItem('sra-theme');
			if (saved) return saved === 'dark';
		}
		return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
	},
	setDark(enabled: boolean) {
		const root = document.documentElement;
		if (enabled) {
			root.classList.add('dark');
			localStorage.setItem('sra-theme', 'dark');
		} else {
			root.classList.remove('dark');
			localStorage.setItem('sra-theme', 'light');
		}
	},
	init() {
		this.setDark(this.prefersDark);
	},
};