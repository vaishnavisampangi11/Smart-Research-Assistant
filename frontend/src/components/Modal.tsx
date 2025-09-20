// src/components/Modal.tsx
import React from 'react';
import Button from './Button';

type Props = { open: boolean; title: string; onClose: () => void; children: React.ReactNode };

export default function Modal({ open, title, onClose, children }: Props) {
	if (!open) return null;
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
			<div className="w-full max-w-2xl rounded-lg bg-white p-4 shadow-xl dark:bg-slate-900">
				<div className="mb-2 flex items-center justify-between">
					<h3 className="text-lg font-semibold">{title}</h3>
					<Button variant="ghost" onClick={onClose}>
						Close
					</Button>
				</div>
				<div>{children}</div>
			</div>
		</div>
	);
}