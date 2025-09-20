// src/components/FileUploader.tsx
import React, { useRef, useState } from 'react';
import Button from './Button';

type Props = { onFilesSelected: (files: File[]) => void };

export default function FileUploader({ onFilesSelected }: Props) {
	const inputRef = useRef<HTMLInputElement>(null);
	const [names, setNames] = useState<string[]>([]);

	return (
		<div className="flex items-center gap-3">
			<input
				ref={inputRef}
				type="file"
				accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
				multiple
				className="hidden"
				onChange={(e) => {
					const files = Array.from(e.target.files || []);
					setNames(files.map((f) => f.name));
					onFilesSelected(files);
				}}
			/>
			<Button onClick={() => inputRef.current?.click()}>Choose Files</Button>
			{names.length > 0 && <div className="text-sm opacity-80">{names.join(', ')}</div>}
		</div>
	);
}