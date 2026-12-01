'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { api } from '@/lib/api';
import { Stage } from '@/lib/types';
import { Compass, RefreshCw, Plus, Edit2, Layers, ArrowRight, X } from 'lucide-react';

export default function StagesPage() {
  const [stages, setStages] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [streamFilter, setStreamFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newStream, setNewStream] = useState<'pre_arrival' | 'settling' | 'university'>('settling');

  // Edit Stage state
  const [editingStage, setEditingStage] = useState<Stage | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStream, setEditStream] = useState<'pre_arrival' | 'settling' | 'university'>('settling');
  const [editSortOrder, setEditSortOrder] = useState(1);
  const [editStatus, setEditStatus] = useState<any>('published');
  const [updating, setUpdating] = useState(false);

  const loadStages = async () => {
    try {
      setLoading(true);
      const res = await api.getStages(streamFilter || undefined);
      setStages(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStages();
  }, [streamFilter]);

  const handleCreateStage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/backend/stages/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: newKey,
          title: newTitle,
          description: newDesc,
          stream: newStream,
          sort_order: stages.length + 1,
          status: 'published',
        }),
      });
      setShowModal(false);
      setNewKey('');
      setNewTitle('');
      setNewDesc('');
      loadStages();
    } catch (err) {
      alert('Failed to create stage');
    }
  };

  const openEditModal = (stage: Stage) => {
    setEditingStage(stage);
    setEditTitle(stage.title);
    setEditDesc(stage.description || '');
    setEditStream(stage.stream);
    setEditSortOrder(stage.sort_order);
    setEditStatus(stage.status);
  };

  const handleUpdateStage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStage) return;
    setUpdating(true);
    try {
      await api.updateStage(editingStage.key, {
        title: editTitle,
        description: editDesc,
        stream: editStream,
        sort_order: editSortOrder,
        status: editStatus,
      });
      setEditingStage(null);
      loadStages();
    } catch (err: any) {
      alert(err?.message || 'Failed to update stage');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Settlement Journeys &amp; Stages" subtitle="Manage stages sequence, journey streams, and eligibility rules" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#123332] font-display">
              13 Settlement Journey Stages
            </h2>
            <p className="text-xs text-[#5A5F6B]">
              Stages define the high-level onboarding and integration milestones. Any number of stages supported.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={streamFilter}
              onChange={(e) => setStreamFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#DEDEE2] rounded-lg text-xs font-semibold text-[#123332] shadow-sm"
            >
              <option value="">All Streams</option>
              <option value="pre_arrival">Pre-Arrival</option>
              <option value="settling">Settling (Core)</option>
              <option value="university">University &amp; College</option>
            </select>

            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg text-xs font-semibold shadow-sm transition"
            >
              <Plus size={15} />
              <span>Add Stage</span>
            </button>
          </div>
        </div>

        {/* Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="bg-white rounded-2xl p-6 border border-[#DEDEE2] shadow-sm hover:border-[#115E59] transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-full bg-[#123332] text-white flex items-center justify-center font-bold text-sm">
                    {stage.sort_order}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(stage)}
                      className="p-1.5 text-[#5A5F6B] hover:text-[#123332] hover:bg-[#F4F4F5] rounded-md transition"
                      title="Edit stage"
                    >
                      <Edit2 size={14} />
                    </button>
                    <StatusBadge status={stage.status} size="sm" />
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-base text-[#123332] font-display">
                    {stage.title}
                  </h3>
                  <div className="text-xs text-[#5A5F6B] font-mono mt-0.5">{stage.key}</div>
                  {stage.description && (
                    <p className="text-xs text-[#5A5F6B] mt-2 line-clamp-2 leading-relaxed">
                      {stage.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0F0F0] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-[#E2ECEB] text-[#123332] rounded-md font-medium capitalize">
                    {stage.stream.replace('_', ' ')}
                  </span>
                  <span className="text-[#5A5F6B] font-semibold">
                    {stage.task_count ?? 0} tasks
                  </span>
                </div>

                <Link
                  href={`/tasks?stage=${stage.key}`}
                  className="flex items-center gap-1 text-[#115E59] font-bold hover:underline"
                >
                  <span>View tasks</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Create Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Add Journey Stage</h3>
                <button onClick={() => setShowModal(false)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateStage} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">
                    Stage Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Housing & Accommodation"
                    value={newTitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewTitle(val);
                      // Auto-generate clean URL/app slug from Title
                      const autoSlug = val
                        .toLowerCase()
                        .trim()
                        .replace(/[^\w\s-]/g, '')
                        .replace(/[\s_-]+/g, '-')
                        .replace(/^-+|-+$/g, '');
                      setNewKey(autoSlug);
                    }}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-[#123332]">
                      System Key (Auto-Generated)
                    </label>
                    <span className="text-[11px] text-gray-400">Unique app identifier</span>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="housing-accommodation"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg font-mono text-gray-600 bg-gray-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    💡 Auto-fills based on the title. Used internally by the mobile app to link tasks.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-[#123332]">Journey Stream</label>
                    <span className="text-[11px] text-gray-400">Target Audience</span>
                  </div>
                  <select
                    value={newStream}
                    onChange={(e) => setNewStream(e.target.value as any)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white font-medium text-[#123332]"
                  >
                    <option value="settling">Settling (Core) — Arrived or newly landing immigrants</option>
                    <option value="pre_arrival">Pre-Arrival — Preparing documents before entering Canada</option>
                    <option value="university">University &amp; College — Tailored for International Students</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Description / Subtitle</label>
                  <textarea
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Brief summary displayed on mobile screen cards"
                    rows={2}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium"
                  >
                    Save Stage
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingStage && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <div>
                  <h3 className="font-bold text-[#123332] font-display">Edit Journey Stage</h3>
                  <div className="text-[11px] font-mono text-[#5A5F6B] mt-0.5">{editingStage.key}</div>
                </div>
                <button onClick={() => setEditingStage(null)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdateStage} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1">Stage Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1">Stream</label>
                    <select
                      value={editStream}
                      onChange={(e) => setEditStream(e.target.value as any)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    >
                      <option value="pre_arrival">Pre-Arrival</option>
                      <option value="settling">Settling (Core)</option>
                      <option value="university">University &amp; College</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Sort Order</label>
                    <input
                      type="number"
                      value={editSortOrder}
                      onChange={(e) => setEditSortOrder(parseInt(e.target.value) || 1)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="in_review">In Review</option>
                    <option value="archived">Archived (Soft Delete)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Description</label>
                  <textarea
                    value={editDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setEditingStage(null)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {updating ? 'Saving...' : 'Update Stage'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
