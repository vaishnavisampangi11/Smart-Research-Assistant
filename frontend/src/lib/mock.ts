// src/lib/mock.ts
import { Report, Usage, DocumentMeta } from '../types';

export const mockDocuments: DocumentMeta[] = [
	{ id: 'doc_1', filename: 'AI_Research_Survey.pdf', uploaded_at: new Date().toISOString(), pages: 8, vector_id: 'v1' },
	{ id: 'doc_2', filename: 'Trends_in_Healthcare_AI.pdf', uploaded_at: new Date().toISOString(), pages: 5, vector_id: 'v2' },
];

export const mockReports: Report[] = [
	{
		id: 'rep_1',
		question: 'What are the key trends in AI for healthcare in 2025?',
		answer: {
			tldr: 'AI in healthcare focuses on multimodal diagnostics, personalization, and clinician assistive tools.',
			keyTakeaways: [
				'Multimodal models improve diagnostic accuracy.',
				'Edge deployments safeguard patient privacy.',
				'RAG pipelines enhance transparency and trust.',
			],
			evidence: [
				{ source: 'doc_1', excerpt: 'Multimodal architectures outperform unimodal on clinical tasks.', score: 0.87 },
				{ source: 'doc_2', excerpt: 'Privacy-preserving edge inference adoption up 40%.', score: 0.78 },
			],
			suggestedNextReads: ['WHO AI in Health 2024', 'FDA AI/ML SaMD Action Plan'],
		},
		citations: [
			{ source: 'doc_1', excerpt: 'See section 3.1 on multimodality', score: 0.8 },
			{ source: 'doc_2', excerpt: 'Edge deployment case studies', score: 0.76 },
		],
		created_at: new Date().toISOString(),
	},
];

export const mockUsage: Usage = {
	user_id: 'demo',
	questions_count: 3,
	reports_count: 2,
	credits: 2,
	pointsOverTime: [
		{ date: '2025-09-15', questions: 1, reports: 1 },
		{ date: '2025-09-16', questions: 2, reports: 1 },
		{ date: '2025-09-17', questions: 3, reports: 2 },
	],
};