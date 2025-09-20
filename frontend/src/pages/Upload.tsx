// src/pages/Upload.tsx
import React, { useState } from 'react';
import Card from '../components/Card';
import FileUploader from '../components/FileUploader';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { ApiClient } from '../api';
import { DocumentMeta } from '../types';

export default function Upload() {
	const [pending, setPending] = useState(false);
	const [docs, setDocs] = useState<DocumentMeta[]>([]);

	async function onFiles(files: File[]) {
		setPending(true);
		try {
			const res = await ApiClient.upload(files);
			setDocs(res.documents);
		} finally {
			setPending(false);
		}
	}

	return (
		<div className="container my-6 space-y-6">
			<Card>
				<h2 className="mb-3 text-xl font-semibold">Upload documents</h2>
				<FileUploader onFilesSelected={onFiles} />
				{pending && (
					<div className="mt-3">
						<Spinner />
					</div>
				)}
			</Card>

			{docs.length > 0 && (
				<Card>
					<h3 className="mb-2 text-lg font-medium">Parsed files</h3>
					<div className="divide-y text-sm">
						{docs.map((d) => (
							<div key={d.id} className="flex items-center justify-between py-2">
								<div>
									<div className="font-medium">{d.filename}</div>
									<div className="opacity-70">Vector ID: {d.vector_id ?? '—'}</div>
								</div>
								<div className="opacity-70">{new Date(d.uploaded_at).toLocaleString()}</div>
							</div>
						))}
					</div>
					<div className="mt-3">
						<Button onClick={() => window.location.reload()}>Done</Button>
					</div>
				</Card>
			)}
		</div>
	);
}