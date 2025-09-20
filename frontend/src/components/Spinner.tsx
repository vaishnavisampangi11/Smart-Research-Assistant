// src/components/Spinner.tsx
import React from 'react';

export default function Spinner() {
	return (
		<div className="flex items-center justify-center">
			<div className="h-5 w-5 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
		</div>
	);
}