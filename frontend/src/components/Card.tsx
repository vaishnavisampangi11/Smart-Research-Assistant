// src/components/Card.tsx
import React from 'react';
import clsx from 'clsx';

export default function Card({ children, className }: React.PropsWithChildren<{ className?: string }>) {
	return (
		<div
			className={clsx(
				'rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950',
				className,
			)}
		>
			{children}
		</div>
	);
}