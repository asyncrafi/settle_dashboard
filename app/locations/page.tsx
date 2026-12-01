'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { api } from '@/lib/api';
import { Place, TaskSummary } from '@/lib/types';
import { MapPin, CheckCircle, AlertCircle, Phone, Globe, ExternalLink, Plus, Edit2, X, Trash2 } from 'lucide-react';

export default function LocationsPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [placeCategories, setPlaceCategories] = useState<{ id: number; key: string; title: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [kindFilter, setKindFilter] = useState('');

  // Edit place state
  const [editingPlace, setEditingPlace] = useState<Place | null>(null);
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editWebsite, setEditWebsite] = useState('');
  const [editStatus, setEditStatus] = useState<any>('published');
  const [editTaskId, setEditTaskId] = useState('');
  const [saving, setSaving] = useState(false);

  // Add place state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newKey, setNewKey] = useState('');
  const [newKind, setNewKind] = useState('service');
  const [newCategoryKey, setNewCategoryKey] = useState('serviceontario');
  const [newTaskId, setNewTaskId] = useState('');
  const [newCity, setNewCity] = useState('Toronto');
  const [newAddress, setNewAddress] = useState('');
  const [newLat, setNewLat] = useState(43.6532);
  const [newLng, setNewLng] = useState(-79.3832);

  const loadPlaces = async () => {
    try {
      setLoading(true);
      const [res, tasksRes, catsRes] = await Promise.all([
        api.getPlaces({ kind: kindFilter || undefined }),
        tasks.length === 0 ? api.getTasks() : Promise.resolve(tasks),
        placeCategories.length === 0 ? api.getPlaceCategories() : Promise.resolve(placeCategories),
      ]);
      setPlaces(res);
      if (tasks.length === 0) setTasks(tasksRes);
      if (placeCategories.length === 0) {
        setPlaceCategories(catsRes);
        if (catsRes.length > 0 && !catsRes.some((c: any) => c.key === newCategoryKey)) {
          setNewCategoryKey(catsRes[0].key);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlaces();
  }, [kindFilter]);

  const openEditModal = (place: Place) => {
    setEditingPlace(place);
    setEditName(place.name);
    setEditAddress(place.address || '');
    setEditCity(place.city || '');
    setEditPhone(place.phone || '');
    setEditWebsite(place.website || '');
    setEditStatus(place.status);
    setEditTaskId(place.linked_tasks?.[0]?.id || '');
  };

  const handleUpdatePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlace) return;
    setSaving(true);
    try {
      await api.updatePlace(editingPlace.id, {
        name: editName,
        address: editAddress,
        city: editCity,
        phone: editPhone,
        website: editWebsite,
        status: editStatus,
        task_id: editTaskId || undefined,
      });
      setEditingPlace(null);
      loadPlaces();
    } catch (err: any) {
      alert(err?.message || 'Failed to update location');
    } finally {
      setSaving(false);
    }
  };

  const handleCreatePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createPlace({
        key: newKey || newName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: newName,
        kind: newKind,
        category_key: newCategoryKey,
        task_id: newTaskId || undefined,
        city: newCity,
        address: newAddress,
        lat: newLat,
        lng: newLng,
        status: 'published',
      });
      setShowAddModal(false);
      setNewName('');
      setNewKey('');
      setNewAddress('');
      setNewTaskId('');
      loadPlaces();
    } catch (err: any) {
      alert(err?.message || 'Failed to add location');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Locations &amp; Community Services" subtitle="Service offices, DriveTest centres, walk-in clinics, and community hubs" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#123332] font-display">
              Service Offices &amp; Places ({places.length})
            </h2>
            <p className="text-xs text-[#5A5F6B]">
              Coordinates are matched to the user's rough device location at request time. Server stores no personal GPS data.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#DEDEE2] rounded-lg text-xs font-semibold text-[#123332] shadow-sm"
            >
              <option value="">All Types</option>
              <option value="service">Service Offices</option>
              <option value="explore">Explore Places</option>
              <option value="community">Community Groups</option>
            </select>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg text-xs font-semibold shadow-sm transition"
            >
              <Plus size={15} />
              <span>Add Location</span>
            </button>
          </div>
        </div>

        {/* Places Table */}
        <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b border-[#DEDEE2] uppercase">
                <tr>
                  <th className="px-6 py-3.5">Place Name &amp; Key</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">City &amp; Coordinates</th>
                  <th className="px-6 py-3.5">Verification</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      Loading locations...
                    </td>
                  </tr>
                ) : places.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      No locations found.
                    </td>
                  </tr>
                ) : (
                  places.map((place) => (
                    <tr key={place.id} className="hover:bg-[#F9FAFB] transition">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#123332]">{place.name}</div>
                        <div className="text-xs text-[#5A5F6B] font-mono">{place.key}</div>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-[#123332]">
                        <span className="px-2.5 py-1 bg-[#E2ECEB] text-[#123332] rounded-md inline-block">
                          {place.category || place.kind}
                        </span>
                        {place.linked_tasks && place.linked_tasks.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {place.linked_tasks.map((lt) => (
                              <span
                                key={lt.id}
                                className="px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-200 rounded text-[10px] font-medium truncate max-w-[180px]"
                                title={`Linked task: ${lt.title}`}
                              >
                                Task: {lt.title}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs">
                        <div className="font-semibold text-[#123332]">{place.city || 'City-wide'}</div>
                        {place.lat && place.lng && (
                          <div className="text-[11px] text-[#5A5F6B] font-mono mt-0.5">
                            {place.lat.toFixed(3)}, {place.lng.toFixed(3)}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs">
                        {place.coord_verified ? (
                          <span className="inline-flex items-center gap-1 text-[#166534] font-medium">
                            <CheckCircle size={14} /> Verified GPS
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#92400E] font-medium bg-[#FEF3C7] px-2 py-0.5 rounded">
                            <AlertCircle size={13} /> City-Centre Placeholder
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={place.status} size="sm" />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => openEditModal(place)}
                          className="p-1.5 text-[#5A5F6B] hover:text-[#123332] hover:bg-[#F4F4F5] rounded-md transition"
                          title="Edit location"
                        >
                          <Edit2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Edit Modal */}
        {editingPlace && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Edit Location</h3>
                <button onClick={() => setEditingPlace(null)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleUpdatePlace} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Name</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Address</label>
                  <input
                    type="text"
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Phone</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    />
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
                      <option value="archived">Archived (Soft Delete)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Website</label>
                  <input
                    type="text"
                    value={editWebsite}
                    onChange={(e) => setEditWebsite(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Link to Task (Optional)</label>
                  <select
                    value={editTaskId}
                    onChange={(e) => setEditTaskId(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white"
                  >
                    <option value="">-- Select a Task --</option>
                    {tasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.stage_title || t.stage_key || 'Task'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setEditingPlace(null)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {saving ? 'Saving...' : 'Update Location'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="font-bold text-[#123332] font-display">Add Service Location</h3>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreatePlace} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Place Name *</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Kind</label>
                    <select
                      value={newKind}
                      onChange={(e) => setNewKind(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                    >
                      <option value="service">Service Office</option>
                      <option value="explore">Explore</option>
                      <option value="community">Community</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1 text-[#123332]">Category</label>
                    <select
                      value={newCategoryKey}
                      onChange={(e) => setNewCategoryKey(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white"
                    >
                      {placeCategories.length > 0 ? (
                        placeCategories.map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {cat.title}
                          </option>
                        ))
                      ) : (
                        <>
                          <option value="serviceontario">ServiceOntario</option>
                          <option value="service-canada-centre">Service Canada Centre</option>
                          <option value="walk-in-clinic">Walk-in clinic</option>
                          <option value="drivetest">DriveTest</option>
                          <option value="service-bc">Service BC</option>
                          <option value="explore-places">Explore places</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Select Task (Optional)</label>
                  <select
                    value={newTaskId}
                    onChange={(e) => setNewTaskId(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332] bg-white"
                  >
                    <option value="">-- Select a Task to Link --</option>
                    {tasks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} ({t.stage_title || t.stage_key || 'Task'})
                      </option>
                    ))}
                  </select>
                  <p className="text-[11px] text-[#5A5F6B] mt-1">
                    Linking a task automatically sets it to show nearby locations of this category.
                  </p>
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">City</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-[#123332]">Street Address</label>
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-3 py-1.5 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-1.5 bg-[#123332] text-white rounded-lg font-medium hover:bg-[#1B4745] transition"
                  >
                    {saving ? 'Saving...' : 'Add Location'}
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
