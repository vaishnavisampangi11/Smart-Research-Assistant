// src/components/ReportViewer.tsx
import React, { useState } from 'react';
import { Report } from '../types';
import Card from './Card';
import Button from './Button';
import Modal from './Modal';

type Props = { report: Report; onExport?: (kind: 'pdf' | 'docx' | 'pptx') => void };

export default function ReportViewer({ report, onExport }: Props) {
	const [open, setOpen] = useState(false);
	const [excerpt, setExcerpt] = useState<{ source: string; excerpt: string } | null>(null);

	return (
		<Card className="space-y-4">
			<div className="flex items-center justify-between">
				<h2 className="text-xl font-semibold">Report</h2>
				<div className="flex gap-2">
					<Button variant="secondary" onClick={() => onExport?.('pdf')}>
						Export PDF
					</Button>
					<Button variant="secondary" onClick={() => onExport?.('docx')}>
						Export Docx
					</Button>
					<Button variant="secondary" onClick={() => onExport?.('pptx')}>
						Export PPTX
					</Button>
				</div>
			</div>

			<div>
				<h3 className="mb-1 text-lg font-medium">TL;DR</h3>
				<p className="opacity-90">{report.answer.tldr}</p>
			</div>

			<div>
				<h3 className="mb-1 text-lg font-medium">Key Takeaways</h3>
				<ul className="list-disc pl-5">
					{report.answer.keyTakeaways.map((k, i) => (
						<li key={i}>{k}</li>
					))}
				</ul>
			</div>

			<div>
				<h3 className="mb-1 text-lg font-medium">Citations</h3>
				<ul className="list-disc pl-5">
					{report.citations.map((c, i) => (
						<li key={i}>
							<button
								className="text-brand-700 underline underline-offset-2 dark:text-brand-200"
								onClick={() => {
									setExcerpt({ source: c.source, excerpt: c.excerpt });
									setOpen(true);
								}}
							>
								{c.source} (score {c.score.toFixed(2)})
							</button>
						</li>
					))}
				</ul>
			</div>

			<Modal open={open} title={excerpt ? `Excerpt from ${excerpt.source}` : 'Excerpt'} onClose={() => setOpen(false)}>
				<p className="whitespace-pre-wrap">{excerpt?.excerpt}</p>
			</Modal>
		</Card>
	);
}