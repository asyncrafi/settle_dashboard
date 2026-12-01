'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { api } from '@/lib/api';
import { Pathway } from '@/lib/types';
import { Briefcase, ShieldCheck, CheckCircle2, Search, ExternalLink, Edit2, X, Plus, Trash2 } from 'lucide-react';

export default function PathwaysPage() {
  const [pathways, setPathways] = useState<Pathway[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Create Pathway State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newNocCode, setNewNocCode] = useState('');
  const [newProvince, setNewProvince] = useState('ON');
  const [newRegulator, setNewRegulator] = useState('');
  const [newRegulated, setNewRegulated] = useState(true);
  const [newStatus, setNewStatus] = useState<any>('published');

  // Edit Pathway State
  const [editingPathway, setEditingPathway] = useState<Pathway | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editNocCode, setEditNocCode] = useState('');
  const [editProvince, setEditProvince] = useState('');
  const [editRegulator, setEditRegulator] = useState('');
  const [editRegulated, setEditRegulated] = useState(true);
  const [editStatus, setEditStatus] = useState<any>('published');
  const [saving, setSaving] = useState(false);

  const loadPathways = async () => {
    try {
      setLoading(true);
      const res = await api.getPathways();
      setPathways(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPathways();
  }, []);

  const openEditModal = (item: Pathway) => {
    setEditingPathway(item);
    setEditTitle(item.profession);
    setEditNocCode(item.noc_code || '');
    setEditProvince(item.province || item.province_code || 'ON');
    setEditRegulator(item.regulator || '');
    setEditRegulated(item.regulated);
    setEditStatus(item.status);
  };

  const handleCreatePathway = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setSaving(true);
    try {
      await api.createPathway({
        profession_title: newTitle.trim(),
        noc_code: newNocCode.trim(),
        province: newProvince,
        regulator_name: newRegulator.trim(),
        regulated: newRegulated,
        status: newStatus,
      });
      setShowCreateModal(false);
      setNewTitle('');
      setNewNocCode('');
      setNewProvince('ON');
      setNewRegulator('');
      setNewRegulated(true);
      setNewStatus('published');
      loadPathways();
    } catch (err: any) {
      alert(err?.message || 'Failed to create pathway');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePathway = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPathway) return;
    setSaving(true);
    try {
      await api.updatePathway(editingPathway.id, {
        profession_title: editTitle,
        noc_code: editNocCode,
        province: editProvince,
        regulator_name: editRegulator,
        regulated: editRegulated,
        status: editStatus,
      });
      setEditingPathway(null);
      loadPathways();
    } catch (err: any) {
      alert(err?.message || 'Failed to update pathway');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePathway = async (item: Pathway) => {
    if (!confirm(`Delete licensing pathway "${item.profession} (${item.province || item.province_code})"?`)) return;
    try {
      await api.deletePathway(item.id);
      setPathways((prev) => prev.filter((p) => p.id !== item.id));
    } catch (err: any) {
      alert(err?.message || 'Failed to delete pathway');
    }
  };

  const filtered = pathways.filter(
    (p) =>
      p.profession.toLowerCase().includes(search.toLowerCase()) ||
      (p.regulator && p.regulator.toLowerCase().includes(search.toLowerCase())) ||
      (p.noc_code && p.noc_code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Regulated Professions &amp; Licensing Pathways" subtitle="44 Canadian licensing pathways, regulatory bodies, and certificate requirements" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#123332] font-display">
              Regulated Jobs Index ({pathways.length})
            </h2>
            <p className="text-xs text-[#5A5F6B]">
              Step-by-step accreditation guide for internationally educated professionals.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={15} />
              <input
                type="text"
                placeholder="Filter professions or regulators..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-[#DEDEE2] rounded-lg text-xs focus:outline-none focus:border-[#115E59]"
              />
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg text-xs font-semibold shadow-sm transition"
            >
              <Plus size={15} />
              <span>Add Pathway</span>
            </button>
          </div>
        </div>

        {/* Pathways Table */}
        <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b border-[#DEDEE2] uppercase">
                <tr>
                  <th className="px-6 py-3.5">Profession Title</th>
                  <th className="px-6 py-3.5">Province</th>
                  <th className="px-6 py-3.5">Regulated</th>
                  <th className="px-6 py-3.5">Regulatory Authority</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      Loading licensing pathways...
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      No professions found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#F9FAFB] transition">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#123332]">{item.profession}</div>
                        {item.noc_code && (
                          <span className="text-[10px] font-mono text-[#5A5F6B] bg-gray-100 px-1.5 py-0.5 rounded">
                            NOC {item.noc_code}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-[#123332]">
                        <span className="px-2 py-0.5 bg-[#E2ECEB] rounded">
                          {item.province || item.province_code || 'ON'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs">
                        {item.regulated ? (
                          <span className="px-2 py-0.5 bg-[#FEF3C7] text-[#92400E] font-semibold rounded text-[11px]">
                            Licence Required
                          </span>
                        ) : (
                          <span className="text-gray-500">Not Regulated</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#5A5F6B] max-w-md">
                        {item.regulator || 'Provincial Regulatory College'}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={item.status} size="sm" />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-1.5 text-[#5A5F6B] hover:text-[#123332] hover:bg-[#F4F4F5] rounded-md transition"
                            title="Edit pathway"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDeletePathway(item)}
                            className="p-1.5 text-[#5A5F6B] hover:text-red-600 hover:bg-red-50 rounded-md transition"
                            title="Delete pathway"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edit Pathway Modal */}
        {editingPathway && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Edit Licensing Pathway</h3>
                <button onClick={() => setEditingPathway(null)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdatePathway} className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block font-semibold mb-1 text-[#123332]">Profession Title *</label>
                    <input
                      type="text"
                      required
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">NOC Code</label>
                    <input
                      type="text"
                      placeholder="e.g. 21300"
                      value={editNocCode}
                      onChange={(e) => setEditNocCode(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Regulatory Authority</label>
                  <input
                    type="text"
                    placeholder="e.g. Professional Engineers Ontario (PEO)"
                    value={editRegulator}
                    onChange={(e) => setEditRegulator(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Province</label>
                    <select
                      value={editProvince}
                      onChange={(e) => setEditProvince(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    >
                      <option value="ON">Ontario (ON)</option>
                      <option value="BC">British Columbia (BC)</option>
                      <option value="AB">Alberta (AB)</option>
                      <option value="QC">Quebec (QC)</option>
                      <option value="MB">Manitoba (MB)</option>
                      <option value="SK">Saskatchewan (SK)</option>
                      <option value="NS">Nova Scotia (NS)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Status</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editRegulated}
                      onChange={(e) => setEditRegulated(e.target.checked)}
                      className="rounded text-[#123332] focus:ring-[#123332]"
                    />
                    <span className="font-semibold text-[#123332]">Regulated profession (licence mandatory to practice)</span>
                  </label>
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setEditingPathway(null)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {saving ? 'Saving...' : 'Update Pathway'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {/* Create Pathway Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Add Licensing Pathway</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreatePathway} className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block font-semibold mb-1 text-[#123332]">Profession Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Civil Engineer"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">NOC Code</label>
                    <input
                      type="text"
                      placeholder="e.g. 21300"
                      value={newNocCode}
                      onChange={(e) => setNewNocCode(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Regulatory Authority</label>
                  <input
                    type="text"
                    placeholder="e.g. Professional Engineers Ontario (PEO)"
                    value={newRegulator}
                    onChange={(e) => setNewRegulator(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Province</label>
                    <select
                      value={newProvince}
                      onChange={(e) => setNewProvince(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white"
                    >
                      <option value="ON">Ontario (ON)</option>
                      <option value="BC">British Columbia (BC)</option>
                      <option value="AB">Alberta (AB)</option>
                      <option value="QC">Quebec (QC)</option>
                      <option value="MB">Manitoba (MB)</option>
                      <option value="SK">Saskatchewan (SK)</option>
                      <option value="NS">Nova Scotia (NS)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newRegulated}
                      onChange={(e) => setNewRegulated(e.target.checked)}
                      className="rounded text-[#123332] focus:ring-[#123332]"
                    />
                    <span className="font-semibold text-[#123332]">Regulated profession (licence mandatory to practice)</span>
                  </label>
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {saving ? 'Creating...' : 'Create Pathway'}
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
