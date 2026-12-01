'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { api } from '@/lib/api';
import { ContentReportItem, OfficialSource } from '@/lib/types';
import { AlertCircle, ShieldCheck, CheckCircle2, ExternalLink, RefreshCw } from 'lucide-react';

export default function ReportsPage() {
  const [reports, setReports] = useState<ContentReportItem[]>([]);
  const [sources, setSources] = useState<OfficialSource[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [rRes, sRes] = await Promise.all([api.getReports(), api.getSources()]);
      setReports(rRes);
      setSources(sRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleResolve = async (id: string, status: string) => {
    try {
      await api.updateReportStatus(id, status);
      setReports(reports.map((r) => (r.id === id ? { ...r, status: status as any } : r)));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Content Quality &amp; Official Sources" subtitle="User-reported outdated info queue and government page source monitoring" />

      <main className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
        {/* Outdated Content Queue */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#123332] font-display">
                Reported Steps Queue ({reports.length})
              </h3>
              <p className="text-xs text-[#5A5F6B]">
                Submitted when users tap "Report outdated info" in the app.
              </p>
            </div>
            <button
              onClick={loadData}
              className="p-2 text-[#5A5F6B] hover:text-[#123332] bg-white border rounded-lg"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
            {reports.length === 0 ? (
              <div className="p-12 text-center text-[#5A5F6B] text-xs space-y-2">
                <CheckCircle2 size={32} className="mx-auto text-[#166534] opacity-70" />
                <div className="font-semibold text-sm text-[#123332]">No open reports</div>
                <div>All user-reported content updates have been addressed.</div>
              </div>
            ) : (
              <div className="divide-y divide-[#F0F0F0]">
                {reports.map((r) => (
                  <div key={r.id} className="p-5 flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#123332]">{r.note}</div>
                      <div className="text-xs text-[#5A5F6B] flex items-center gap-3">
                        <span>Reported: {r.created_at}</span>
                        <StatusBadge status={r.status} size="sm" />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {r.status === 'open' && (
                        <>
                          <button
                            onClick={() => handleResolve(r.id, 'verified')}
                            className="px-3 py-1.5 bg-[#166534] text-white text-xs font-semibold rounded-lg"
                          >
                            Mark Verified
                          </button>
                          <button
                            onClick={() => handleResolve(r.id, 'dismissed')}
                            className="px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-medium rounded-lg"
                          >
                            Dismiss
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Official Sources Monitor */}
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-[#123332] font-display">
              Official Government Sources ({sources.length})
            </h3>
            <p className="text-xs text-[#5A5F6B]">
              IRCC, CRA, Service Canada, Provincial colleges. Source monitor compares SHA-256 content hashes to detect changes.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b uppercase">
                <tr>
                  <th className="px-6 py-3.5">Source &amp; Publisher</th>
                  <th className="px-6 py-3.5">Official Link</th>
                  <th className="px-6 py-3.5">Content Hash</th>
                  <th className="px-6 py-3.5">Last Verified</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {sources.map((s) => (
                  <tr key={s.id} className="hover:bg-[#F9FAFB] transition">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-[#123332]">{s.title || s.key}</div>
                      <div className="text-xs text-[#5A5F6B]">{s.publisher}</div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-[#115E59]">
                      {s.url ? (
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 hover:underline truncate max-w-xs"
                        >
                          <span className="truncate">{s.url}</span>
                          <ExternalLink size={12} className="flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-gray-400">None</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-[#5A5F6B]">
                      {s.content_hash ? s.content_hash.slice(0, 16) + '...' : 'pending'}
                    </td>
                    <td className="px-6 py-4 text-xs text-[#166534] font-medium">
                      {s.last_verified || 'Current'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
