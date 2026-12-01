'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { Layers, Smartphone } from 'lucide-react';

export default function ScreensPage() {
  const [screens, setScreens] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/backend/screens/')
      .then((r) => r.json())
      .then((data) => {
        setScreens(data);
        setLoading(false);
      })
      .catch((e) => setLoading(false));
  }, []);

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Screens &amp; Template Layout Sections" subtitle="Configure what each main screen (Home, Journey, Explore, Help, Me) contains" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        <div className="p-4 bg-[#E2ECEB] rounded-xl border border-[#C5D8D7] text-xs text-[#123332] leading-relaxed">
          <strong>Template-Driven Screens:</strong> Each screen layout is built from ordered <code className="font-mono bg-white px-1.5 py-0.5 rounded">layout_sections</code>. Add or reorder sections here and the mobile app renders the change instantly without needing an App Store update.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {screens.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-[#DEDEE2] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b">
                <div className="flex items-center gap-2.5">
                  <Smartphone size={20} className="text-[#115E59]" />
                  <h3 className="font-bold text-[#123332] text-base capitalize">{s.key} Screen</h3>
                </div>
                <span className="text-xs bg-[#E2ECEB] px-2.5 py-1 rounded-full font-mono text-[#123332]">
                  key: {s.key}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#5A5F6B] uppercase tracking-wider">
                  Layout Sections ({s.sections?.length || 0})
                </div>

                <div className="space-y-1.5">
                  {s.sections && s.sections.length > 0 ? (
                    s.sections.map((sec: any) => (
                      <div key={sec.id} className="p-3 bg-[#F4F4F5] rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <div className="font-semibold text-[#123332]">{sec.title || sec.section_type}</div>
                          <div className="text-[11px] text-[#5A5F6B] font-mono">type: {sec.section_type}</div>
                        </div>
                        <StatusBadge status={sec.status} size="sm" />
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-400 py-3 text-center">No custom sections defined</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
