// src/pages/Dashboard.tsx
import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ApiClient } from '../api';
import { Report, Usage } from '../types';
import { UsageChart } from '../components/Charts';

export default function Dashboard({ onNavigate }: { onNavigate: (r: string) => void }) {
	const [usage, setUsage] = useState<Usage | null>(null);
	const [reports, setReports] = useState<Report[]>([]);
	const [pathway, setPathway] = useState<{ updated_at: string } | null>(null);

	useEffect(() => {
		ApiClient.usage('demo').then(setUsage);
		ApiClient.history('demo').then((d) => setReports(d.reports));
		ApiClient.pathwayStatus().then(setPathway);
	}, []);

	return (
		<div className="container my-6 space-y-6">
			<div className="grid gap-4 md:grid-cols-3">
				<Card>
					<div className="text-sm opacity-70">Questions asked</div>
					<div className="text-2xl font-semibold">{usage?.questions_count ?? 0}</div>
				</Card>
				<Card>
					<div className="text-sm opacity-70">Reports generated</div>
					<div className="text-2xl font-semibold">{usage?.reports_count ?? 0}</div>
				</Card>
				<Card>
					<div className="text-sm opacity-70">Credits consumed</div>
					<div className="text-2xl font-semibold">{usage?.credits ?? 0}</div>
				</Card>
			</div>

			{usage && <UsageChart usage={usage} />}

			<Card>
				<div className="mb-3 flex items-center justify-between">
					<h3 className="text-lg font-medium">Recent Reports</h3>
					<Button onClick={() => onNavigate('/ask')}>Generate Report</Button>
				</div>
				<div className="divide-y">
					{reports.map((r) => (
						<div key={r.id} className="py-3">
							<div className="font-medium">{r.question}</div>
							<div className="text-sm opacity-80">Created {new Date(r.created_at).toLocaleString()}</div>
						</div>
					))}
				</div>
			</Card>

			<Card>
				<div className="flex items-center justify-between">
					<div>
						<div className="text-sm opacity-70">Live source status</div>
						<div className="text-lg font-medium">Updated at {pathway ? new Date(pathway.updated_at).toLocaleTimeString() : '—'}</div>
					</div>
					<Button onClick={() => onNavigate('/upload')}>Upload new sources</Button>
				</div>
			</Card>
            <Card>
  <h3 className="mb-2 text-lg font-medium">About Smart Research Assistant</h3>
  <ul className="list-disc pl-5">
    <li>Upload PDFs and ask questions grounded in your documents (RAG).</li>
    <li>Source transparency map shows which insight came from which source.</li>
    <li>Export reports to PDF, Word, and PowerPoint.</li>
    <li>Live updates stub via Pathway status.</li>
  </ul>
  {/* Optional: add a GIF or image */}
  {/* <img src="/some-attractive.gif" alt="demo" className="mt-3 rounded" /> */}
</Card>
<footer className="text-center text-sm opacity-70">© {new Date().getFullYear()} Smart Research Assistant</footer>
		</div>
	);
}