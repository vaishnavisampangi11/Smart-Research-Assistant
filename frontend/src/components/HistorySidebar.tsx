import React, { useEffect, useState } from 'react';
import { ApiClient } from '../api';
import { Report } from '../types';

export default function HistorySidebar({ onOpen }: { onOpen: (id: string) => void }) {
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

  return (
    <aside className="hidden w-64 shrink-0 border-r p-3 md:block dark:border-slate-800">
      <div className="mb-2 text-sm font-medium opacity-70">Recent Reports</div>
      {loading ? (
        <div className="text-sm text-gray-500">Loading...</div>
      ) : reports.length === 0 ? (
        <div className="text-sm text-gray-500">No reports yet</div>
      ) : (
        <div className="space-y-2">
          {reports.slice(0, 10).map((r) => (
            <button
              key={r.id}
              className="w-full rounded border p-2 text-left text-sm hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"
              onClick={() => onOpen(r.id)}
              title={r.question}
            >
              <div className="truncate font-medium">{r.question}</div>
              <div className="text-xs text-gray-500">
                {new Date(r.created_at).toLocaleDateString()}
              </div>
            </button>
          ))}
        </div>
      )}
    </aside>
  );
}