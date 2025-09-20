// src/types.ts
export type Citation = { source: string; excerpt: string; score: number; url?: string };
export type Report = {
	id: string;
	user_id?: string;
	question: string;
	answer: {
		tldr: string;
		keyTakeaways: string[];
		evidence: Citation[];
		suggestedNextReads: string[];
	};
	citations: Citation[];
	created_at: string;
	updated_at?: string;
};
export type Usage = {
	user_id: string;
	questions_count: number;
	reports_count: number;
	credits: number;
	pointsOverTime?: { date: string; questions: number; reports: number }[];
};
export type DocumentMeta = {
	id: string;
	filename: string;
	uploaded_at: string;
	vector_id?: string;
	pages?: number;
};