'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { api } from '@/lib/api';
import { Partner, Offer } from '@/lib/types';
import { Handshake, Tag, Calendar, ExternalLink, Plus, Edit2, X } from 'lucide-react';

export default function PartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Partner State
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [editName, setEditName] = useState('');
  const [editRef, setEditRef] = useState('');
  const [editActive, setEditActive] = useState(false);
  const [updating, setUpdating] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [pRes, oRes] = await Promise.all([api.getPartners(), api.getOffers()]);
      setPartners(pRes);
      setOffers(oRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openEditModal = (p: Partner) => {
    setEditingPartner(p);
    setEditName(p.name);
    setEditRef(p.registered_ref || '');
    setEditActive(p.active);
  };

  const handleUpdatePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPartner) return;
    setUpdating(true);
    try {
      await api.updatePartner(editingPartner.id, {
        name: editName,
        registered_ref: editRef,
        active: editActive,
      });
      setEditingPartner(null);
      loadData();
    } catch (err: any) {
      alert(err?.message || 'Failed to update partner');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Partners &amp; Sponsored Offers" subtitle="Manage corporate partnerships, static discount codes, and settlement sponsors" />

      <main className="p-6 md:p-8 space-y-8 flex-1 max-w-7xl w-full mx-auto">
        {/* Policy Notice */}
        <div className="p-4 bg-[#E3EFE8] rounded-xl border border-[#C5D8D7] text-xs text-[#1F4A36] space-y-1">
          <div className="font-bold">Strict Order Rule: Official Source → Free Help → Sponsored</div>
          <div>Partners remain inactive until contracts are fully signed. Offers use static codes only (never user tracking URLs).</div>
        </div>

        {/* Partners Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#123332] font-display">
              Commercial Partners ({partners.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {partners.map((p) => (
              <div key={p.id} className="bg-white p-5 rounded-2xl border border-[#DEDEE2] shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#123332] text-sm">{p.name}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(p)}
                      className="p-1 text-[#5A5F6B] hover:text-[#123332] hover:bg-[#F4F4F5] rounded transition"
                      title="Edit partner"
                    >
                      <Edit2 size={13} />
                    </button>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        p.active ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {p.active ? 'Active Deal' : 'Inactive'}
                    </span>
                  </div>
                </div>
                {p.registered_ref && (
                  <div className="text-xs text-[#5A5F6B] font-mono">
                    Ref / CICC: {p.registered_ref}
                  </div>
                )}
                <div className="text-xs text-[#5A5F6B] pt-2 border-t">
                  {p.offer_count} offers configured
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Partner Modal */}
        {editingPartner && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Edit Partner</h3>
                <button onClick={() => setEditingPartner(null)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdatePartner} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Partner Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Registration Reference / CICC</label>
                  <input
                    type="text"
                    value={editRef}
                    onChange={(e) => setEditRef(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editActive}
                      onChange={(e) => setEditActive(e.target.checked)}
                      className="rounded text-[#123332] focus:ring-[#123332]"
                    />
                    <span className="font-semibold text-[#123332]">Active Deal (contracts fully signed)</span>
                  </label>
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setEditingPartner(null)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {updating ? 'Saving...' : 'Update Partner'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Offers Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#123332] font-display">
            Offers &amp; Perks ({offers.length})
          </h3>

          <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b uppercase">
                <tr>
                  <th className="px-6 py-3.5">Offer Title</th>
                  <th className="px-6 py-3.5">Partner</th>
                  <th className="px-6 py-3.5">Static Code</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {offers.map((o) => (
                  <tr key={o.id} className="hover:bg-[#F9FAFB] transition">
                    <td className="px-6 py-4 font-semibold text-[#123332]">{o.title}</td>
                    <td className="px-6 py-4 text-xs font-medium text-[#5A5F6B]">{o.partner}</td>
                    <td className="px-6 py-4 text-xs font-mono font-bold text-[#115E59]">
                      {o.code || 'None'}
                    </td>
                    <td className="px-6 py-4 text-xs text-[#5A5F6B] capitalize">{o.category || 'General'}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={o.status} size="sm" />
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
