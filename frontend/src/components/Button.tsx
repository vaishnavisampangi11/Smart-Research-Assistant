// src/components/Button.tsx
import React from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'primary' | 'secondary' | 'ghost';
};

export default function Button({ className, variant = 'primary', ...props }: Props) {
	const base =
		'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
	const styles = {
		primary: 'bg-brand-600 hover:bg-brand-700 text-white focus:ring-brand-700 dark:focus:ring-offset-slate-900',
		secondary:
			'bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-100',
		ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800',
	};
	return <button className={twMerge(base, styles[variant], clsx('px-4 py-2', className))} {...props} />;
}