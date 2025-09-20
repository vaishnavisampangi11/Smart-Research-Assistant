// src/pages/History.tsx
import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ApiClient } from '../api';
import { Report } from '../types';

export default function History() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await ApiClient.history('demo');
        setReports(data.reports);
      } catch (error) {
        console.error('Failed to load history:', error);
      } finally {
        setLoading(false);
      }
    };
    loadHistory();
  }, []);

  const handleExport = async (reportId: string, format: 'pdf' | 'docx' | 'pptx') => {
    try {
      const { url } = await ApiClient.export(reportId, format);
      if (url && url !== '#') {
        const link = document.createElement('a');
        link.href = url;
        link.download = `report_${reportId}.${format}`;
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
  };

  return (
    <div className="container my-6 space-y-6">
      <Card>
        <h2 className="mb-3 text-xl font-semibold">Report History</h2>
        {loading ? (
          <div className="text-center py-4">Loading history...</div>
        ) : reports.length === 0 ? (
          <div className="text-center py-4 text-gray-500">No reports found. Generate some reports first!</div>
        ) : (
          <div className="divide-y">
            {reports.map((r) => (
              <div key={r.id} className="py-4">
                <div className="mb-2">
                  <div className="font-medium text-lg">{r.question}</div>
                  <div className="text-sm text-gray-500">{new Date(r.created_at).toLocaleString()}</div>
                </div>
                <div className="mb-2">
                  <div className="text-sm font-medium">TL;DR:</div>
                  <div className="text-sm text-gray-700">{r.answer.tldr}</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => handleExport(r.id, 'pdf')}>
                    Export PDF
                  </Button>
                  <Button variant="secondary" onClick={() => handleExport(r.id, 'docx')}>
                    Export DOCX
                  </Button>
                  <Button variant="secondary" onClick={() => handleExport(r.id, 'pptx')}>
                    Export PPTX
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}