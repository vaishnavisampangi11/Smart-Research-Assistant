import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { ApiClient } from '../api';
import { Report, DocumentMeta } from '../types';
import ReportViewer from '../components/ReportViewer';
import SourceMap from '../components/SourceMap';

export default function Ask() {
  const [q, setQ] = useState('');
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [docs, setDocs] = useState<DocumentMeta[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => { 
    ApiClient.documents('demo').then(setDocs); 
  }, []);

  function toggle(id: string) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }

  async function run() {
    setLoading(true);
    try {
      const res = await ApiClient.ask(q, Array.from(selected));
      setReport(res.report);
    } finally { 
      setLoading(false); 
    }
  }

  return (
    <div className="container my-6 space-y-6">
      <Card>
        <h2 className="mb-3 text-xl font-semibold">Ask a question</h2>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type your research question..."
          className="w-full rounded-md border border-slate-300 bg-white p-3 outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900"
        />
        
        {docs.length > 0 && (
          <div className="mt-3">
            <div className="mb-1 text-sm opacity-80">Limit to sources (optional):</div>
            <div className="flex flex-wrap gap-2">
              {docs.map(d => (
                <label key={d.id} className="inline-flex items-center gap-2 rounded border px-2 py-1">
                  <input type="checkbox" checked={selected.has(d.id)} onChange={()=>toggle(d.id)} />
                  <span className="text-sm">{d.filename}</span>
                </label>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-3">
          <Button onClick={run} disabled={!q || loading}>
            {loading ? <Spinner /> : 'Generate Report'}
          </Button>
        </div>
      </Card>

      {report && (
        <>
          <ReportViewer
            report={report}
            onExport={async (k) => {
              try {
                const { url } = await ApiClient.export(report.id, k);
                if (url && url !== '#') {
                  // Create a temporary link to trigger download
                  const link = document.createElement('a');
                  link.href = url;
                  link.download = `report_${report.id}.${k}`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  alert('Export failed. Please try again.');
                }
              } catch (error) {
                console.error('Export failed:', error);
                alert('Export failed. Please try again.');
              }
            }}
          />
          <SourceMap report={report} />
        </>
      )}
    </div>
  );
}