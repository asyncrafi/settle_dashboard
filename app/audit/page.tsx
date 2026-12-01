'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { api } from '@/lib/api';
import { AuditLogItem } from '@/lib/types';
import { History, Shield } from 'lucide-react';

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getAuditLogs()
      .then((res) => {
        setLogs(res);
        setLoading(false);
      })
      .catch((e) => setLoading(false));
  }, []);

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Admin Audit History" subtitle="Full immutable audit trail of content additions, edits, publishes, and soft-deletions" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b uppercase">
              <tr>
                <th className="px-6 py-3.5">Admin Staff</th>
                <th className="px-6 py-3.5">Action</th>
                <th className="px-6 py-3.5">Entity Type</th>
                <th className="px-6 py-3.5">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F0F0]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-xs text-[#5A5F6B]">
                    No audit records logged yet. Actions performed in the CMS will appear here.
                  </td>
                </tr>
              ) : (
                logs.map((l) => (
                  <tr key={l.id} className="hover:bg-[#F9FAFB] transition text-xs">
                    <td className="px-6 py-4 font-semibold text-[#123332]">{l.admin}</td>
                    <td className="px-6 py-4 font-mono font-bold uppercase text-[#115E59]">{l.action}</td>
                    <td className="px-6 py-4 capitalize text-[#5A5F6B]">{l.entity_type}</td>
                    <td className="px-6 py-4 text-[#5A5F6B]">{l.created_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
