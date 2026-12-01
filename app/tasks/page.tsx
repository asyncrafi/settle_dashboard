'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { ContentBlockCard, AddBlockVisualForm } from '@/components/BlockRenderer';
import { api } from '@/lib/api';
import { TaskSummary, TaskDetail } from '@/lib/types';
import {
  Search,
  Filter,
  Plus,
  RefreshCw,
  Eye,
  CheckCircle2,
  Archive,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  MapPin,
  ListOrdered,
  X,
  FileText,
  Edit2,
  Trash2,
  Save,
} from 'lucide-react';

export default function TasksPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-[#5A5F6B]">Loading tasks workspace...</div>}>
      <TasksContent />
    </Suspense>
  );
}

function TasksContent() {
  const searchParams = useSearchParams();
  const initialStage = searchParams.get('stage') || '';
  const initialTaskId = searchParams.get('id') || '';

  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [stages, setStages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState(initialStage);
  const [provinceFilter, setProvinceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  // Selected task for inspection drawer
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(initialTaskId || null);
  const [taskDetail, setTaskDetail] = useState<TaskDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Create task modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newStage, setNewStage] = useState('status');
  const [newProvince, setNewProvince] = useState('All');
  const [newLocationMode, setNewLocationMode] = useState('none');
  const [newSortOrder, setNewSortOrder] = useState<number>(1);
  const [creating, setCreating] = useState(false);

  // Edit task state
  const [isEditingTask, setIsEditingTask] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editStage, setEditStage] = useState('');
  const [editProvince, setEditProvince] = useState('');
  const [editLocationMode, setEditLocationMode] = useState('none');
  const [editSortOrder, setEditSortOrder] = useState<number>(0);
  const [savingTask, setSavingTask] = useState(false);

  // Rules Engine (Why reasons) state
  const [newWhyTag, setNewWhyTag] = useState('');
  const [savingWhy, setSavingWhy] = useState(false);

  // Checklist state
  const [checklistEnabled, setChecklistEnabled] = useState(true);
  const [newChecklistText, setNewChecklistText] = useState('');
  const [newChecklistPerPerson, setNewChecklistPerPerson] = useState(false);
  const [addingChecklist, setAddingChecklist] = useState(false);

  // Content block state
  const [showAddBlock, setShowAddBlock] = useState(false);
  const [newBlockType, setNewBlockType] = useState('glance');
  const [newBlockData, setNewBlockData] = useState('{\n  "title": "Quick Overview",\n  "bullets": ["Point 1", "Point 2"]\n}');
  const [addingBlock, setAddingBlock] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [tasksRes, stagesRes] = await Promise.all([
        api.getTasks({
          stage: stageFilter || undefined,
          province: provinceFilter || undefined,
          status: statusFilter || undefined,
          q: search || undefined,
        }),
        api.getStages(),
      ]);
      setTasks(tasksRes);
      setStages(stagesRes);
      if (initialTaskId) {
        openTaskDetail(initialTaskId);
      }
    } catch (err) {
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    loadData();
  }, [stageFilter, provinceFilter, statusFilter]);

  useEffect(() => {
    if (initialTaskId) {
      openTaskDetail(initialTaskId);
    }
  }, [initialTaskId]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    loadData();
  };

  // Pagination calculation
  const totalPages = Math.ceil(tasks.length / pageSize) || 1;
  const paginatedTasks = tasks.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const openTaskDetail = async (id: string) => {
    setSelectedTaskId(id);
    setIsEditingTask(false);
    setShowAddBlock(false);
    setDetailLoading(true);
    try {
      const res = await api.getTaskDetail(id);
      setTaskDetail(res);
      setEditTitle(res.title);
      setEditSummary(res.summary || '');
      setEditStage(res.stage_key || res.stage || '');
      setEditProvince(res.province || res.province_code || 'All');
      setEditLocationMode(res.location_mode || 'none');
      setEditSortOrder(res.sort_order ?? 0);
    } catch (err) {
      console.error('Failed to load task detail:', err);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleSaveTaskEdit = async () => {
    if (!taskDetail) return;
    setSavingTask(true);
    try {
      await api.updateTask(taskDetail.id, {
        title: editTitle,
        summary: editSummary,
        stage_key: editStage,
        province: editProvince === 'All' ? '' : editProvince,
        location_mode: editLocationMode,
        sort_order: editSortOrder,
      });
      setTaskDetail({
        ...taskDetail,
        title: editTitle,
        summary: editSummary,
        stage_key: editStage,
        province: editProvince,
        location_mode: editLocationMode as any,
        sort_order: editSortOrder,
      });
      setIsEditingTask(false);
      loadData();
    } catch (err: any) {
      alert(err?.message || 'Failed to update task');
    } finally {
      setSavingTask(false);
    }
  };

  const handleAddWhyTag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskDetail || !newWhyTag.trim()) return;
    const tag = newWhyTag.trim();
    const current = taskDetail.why || [];
    if (current.includes(tag)) {
      setNewWhyTag('');
      return;
    }
    const updated = [...current, tag];
    setSavingWhy(true);
    try {
      await api.updateTask(taskDetail.id, { why_reasons: updated });
      setTaskDetail({ ...taskDetail, why: updated });
      setNewWhyTag('');
    } catch (err: any) {
      alert(err?.message || 'Failed to add rule tag');
    } finally {
      setSavingWhy(false);
    }
  };

  const handleRemoveWhyTag = async (tagToRemove: string) => {
    if (!taskDetail) return;
    const updated = (taskDetail.why || []).filter((w) => w !== tagToRemove);
    setSavingWhy(true);
    try {
      await api.updateTask(taskDetail.id, { why_reasons: updated });
      setTaskDetail({ ...taskDetail, why: updated });
    } catch (err: any) {
      alert(err?.message || 'Failed to remove rule tag');
    } finally {
      setSavingWhy(false);
    }
  };

  const handleAddChecklistItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskDetail || !newChecklistText.trim()) return;
    setAddingChecklist(true);
    try {
      const res = await api.addChecklistItem(taskDetail.id, {
        text: newChecklistText.trim(),
        per_person: newChecklistPerPerson,
      });
      setTaskDetail({
        ...taskDetail,
        checklist: [...(taskDetail.checklist || []), res],
      });
      setNewChecklistText('');
    } catch (err: any) {
      alert(err?.message || 'Failed to add checklist item');
    } finally {
      setAddingChecklist(false);
    }
  };

  const handleToggleChecklistPerPerson = async (itemId: string, newPerPerson: boolean) => {
    if (!taskDetail) return;
    try {
      await api.updateChecklistItem(taskDetail.id, itemId, { per_person: newPerPerson });
      setTaskDetail({
        ...taskDetail,
        checklist: (taskDetail.checklist || []).map((c) =>
          c.id === itemId ? { ...c, per_person: newPerPerson } : c
        ),
      });
    } catch (err: any) {
      alert(err?.message || 'Failed to update checklist item');
    }
  };

  const handleDeleteChecklistItem = async (itemId: string) => {
    if (!taskDetail) return;
    try {
      await api.deleteChecklistItem(taskDetail.id, itemId);
      setTaskDetail({
        ...taskDetail,
        checklist: (taskDetail.checklist || []).filter((c) => c.id !== itemId),
      });
    } catch (err: any) {
      alert(err?.message || 'Failed to delete checklist item');
    }
  };

  const handleAddBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskDetail) return;
    setAddingBlock(true);
    try {
      let parsed = {};
      try {
        parsed = JSON.parse(newBlockData);
      } catch (e) {
        alert('Invalid JSON in block data');
        setAddingBlock(false);
        return;
      }
      await api.addContentBlock(taskDetail.id, {
        type: newBlockType,
        data: parsed,
      });
      setShowAddBlock(false);
      const updated = await api.getTaskDetail(taskDetail.id);
      setTaskDetail(updated);
    } catch (err: any) {
      alert(err?.message || 'Failed to add content block');
    } finally {
      setAddingBlock(false);
    }
  };

  const handleDeleteBlock = async (blockId: string) => {
    if (!taskDetail) return;
    try {
      await api.deleteContentBlock(blockId);
      setTaskDetail({
        ...taskDetail,
        blocks: (taskDetail.blocks || []).filter((b) => b.id !== blockId),
      });
    } catch (err: any) {
      alert(err?.message || 'Failed to delete content block');
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await api.setTaskStatus(id, newStatus);
      if (taskDetail && taskDetail.id === id) {
        setTaskDetail({ ...taskDetail, status: newStatus as any });
      }
      setTasks(tasks.map((t) => (t.id === id ? { ...t, status: newStatus as any } : t)));
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey || !newTitle) {
      alert('Key and Title are required');
      return;
    }
    setCreating(true);
    try {
      await api.createTask({
        key: newKey,
        title: newTitle,
        stage_key: newStage,
        province: newProvince === 'All' ? '' : newProvince,
        location_mode: newLocationMode,
        sort_order: newSortOrder,
        status: 'draft',
      });
      setShowCreateModal(false);
      setNewKey('');
      setNewTitle('');
      setNewSortOrder(1);
      loadData();
    } catch (err: any) {
      alert(err?.message || 'Failed to create task');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Header title="Tasks Builder &amp; Content Management" subtitle="Manage tasks, ordered blocks, checklist items, and location rules" />

      <main className="p-6 md:p-8 space-y-6 flex-1 max-w-7xl w-full mx-auto">
        {/* Controls Bar */}
        <div className="bg-white rounded-2xl p-5 border border-[#DEDEE2] shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search by title, key, or summary..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-[#F4F4F5] border border-transparent rounded-lg focus:outline-none focus:border-[#115E59] focus:bg-white transition"
              />
            </form>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <button
                onClick={loadData}
                className="p-2 text-[#5A5F6B] hover:text-[#123332] bg-[#F4F4F5] hover:bg-gray-200 rounded-lg transition"
                title="Reload"
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg text-sm font-medium transition shadow-sm"
              >
                <Plus size={16} />
                <span>Create Task</span>
              </button>
            </div>
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-100 text-xs">
            <div className="flex items-center gap-1.5 text-[#5A5F6B] font-medium mr-1">
              <Filter size={14} />
              <span>Filters:</span>
            </div>

            {/* Stage Filter */}
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-3 py-1.5 bg-[#F4F4F5] border border-gray-200 rounded-lg font-medium text-[#123332] focus:outline-none focus:border-[#115E59]"
            >
              <option value="">All Stages ({stages.length})</option>
              {stages.map((s) => (
                <option key={s.id} value={s.key}>
                  {s.sort_order}. {s.title}
                </option>
              ))}
            </select>

            {/* Province Filter */}
            <select
              value={provinceFilter}
              onChange={(e) => setProvinceFilter(e.target.value)}
              className="px-3 py-1.5 bg-[#F4F4F5] border border-gray-200 rounded-lg font-medium text-[#123332] focus:outline-none focus:border-[#115E59]"
            >
              <option value="">All Provinces &amp; Federal</option>
              <option value="All">All Canada (National / Federal)</option>
              <option value="ON">Ontario (ON)</option>
              <option value="BC">British Columbia (BC)</option>
              <option value="QC">Quebec (QC)</option>
              <option value="MB">Manitoba (MB)</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 bg-[#F4F4F5] border border-gray-200 rounded-lg font-medium text-[#123332] focus:outline-none focus:border-[#115E59]"
            >
              <option value="">All Statuses</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="in_review">In Review</option>
              <option value="archived">Archived</option>
            </select>

            {(stageFilter || provinceFilter || statusFilter || search) && (
              <button
                onClick={() => {
                  setStageFilter('');
                  setProvinceFilter('');
                  setStatusFilter('');
                  setSearch('');
                }}
                className="text-xs text-[#CA292E] font-medium hover:underline ml-auto"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-2xl border border-[#DEDEE2] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#DEDEE2] flex items-center justify-between">
            <div className="text-sm font-bold text-[#123332]">
              Tasks ({tasks.length})
            </div>
            <div className="text-xs text-[#5A5F6B]">
              Order everywhere: Official Source → Free Help → Sponsored
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold text-[#5A5F6B] border-b border-[#DEDEE2] uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3.5">Task Title &amp; Key</th>
                  <th className="px-6 py-3.5">Stage</th>
                  <th className="px-6 py-3.5">Province</th>
                  <th className="px-6 py-3.5">Blocks &amp; Checklist</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      Loading tasks...
                    </td>
                  </tr>
                ) : tasks.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-[#5A5F6B]">
                      No tasks matched your filter criteria.
                    </td>
                  </tr>
                ) : (
                  paginatedTasks.map((task) => (
                    <tr
                      key={task.id}
                      onClick={() => openTaskDetail(task.id)}
                      className="hover:bg-[#F9FAFB] cursor-pointer transition"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#123332] hover:text-[#115E59] transition">
                          {task.title}
                        </div>
                        <div className="text-xs text-[#5A5F6B] font-mono mt-0.5">
                          {task.key}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-[#123332]">
                        <span className="px-2.5 py-1 bg-[#E2ECEB] text-[#123332] rounded-md">
                          {task.stage_title || task.stage_key}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs">
                        {task.province_code === 'All' ? (
                          <span className="text-[#5A5F6B] font-medium">All Canada (National)</span>
                        ) : task.province_code === 'ON' ? (
                          <span className="px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-900 font-semibold rounded-md inline-flex items-center gap-1">
                            🇨🇦 Ontario (ON)
                          </span>
                        ) : task.province_code === 'BC' ? (
                          <span className="px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-900 font-semibold rounded-md inline-flex items-center gap-1">
                            🇨🇦 British Columbia (BC)
                          </span>
                        ) : task.province_code === 'QC' ? (
                          <span className="px-2.5 py-1 bg-indigo-50 border border-indigo-200 text-indigo-900 font-semibold rounded-md inline-flex items-center gap-1">
                            🇨🇦 Quebec (QC)
                          </span>
                        ) : task.province_code === 'MB' ? (
                          <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold rounded-md inline-flex items-center gap-1">
                            🇨🇦 Manitoba (MB)
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 bg-gray-100 border border-gray-200 text-gray-800 font-semibold rounded-md">
                            {task.province_code}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#5A5F6B]">
                        <div className="flex items-center gap-2">
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium text-gray-700">
                            {task.blocks_count} blocks
                          </span>
                          <span className="bg-gray-100 px-2 py-0.5 rounded font-medium text-gray-700">
                            {task.checklist_count} checklist
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={task.status} size="sm" />
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openTaskDetail(task.id);
                          }}
                          className="p-1.5 text-[#5A5F6B] hover:text-[#123332] hover:bg-[#E2ECEB] rounded-lg transition"
                          title="Inspect blocks"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {tasks.length > 0 && (
            <div className="px-6 py-3.5 border-t border-[#DEDEE2] bg-[#F9FAFB] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#5A5F6B]">
                <span>Showing</span>
                <span className="font-bold text-[#123332]">
                  {(currentPage - 1) * pageSize + 1}
                </span>
                <span>to</span>
                <span className="font-bold text-[#123332]">
                  {Math.min(currentPage * pageSize, tasks.length)}
                </span>
                <span>of</span>
                <span className="font-bold text-[#123332]">{tasks.length}</span>
                <span>tasks</span>

                <span className="mx-2 text-gray-300">|</span>
                <span>Rows per page:</span>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-2 py-1 bg-white border border-gray-200 rounded font-medium text-[#123332] focus:outline-none"
                >
                  <option value={10}>10</option>
                  <option value={15}>15</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg font-medium text-[#123332] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={14} />
                  <span>Prev</span>
                </button>

                <div className="px-3 py-1.5 font-semibold text-[#123332]">
                  Page {currentPage} of {totalPages}
                </div>

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg font-medium text-[#123332] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Task Detail / Blocks Inspection Drawer */}
        {selectedTaskId && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end">
            <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
              {/* Drawer Header */}
              <div className="p-6 border-b border-[#DEDEE2] flex items-center justify-between bg-[#F4F4F5]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#115E59]">
                      {taskDetail?.key}
                    </span>
                    {taskDetail && <StatusBadge status={taskDetail.status} size="sm" />}
                  </div>
                  <h3 className="text-lg font-bold text-[#123332] font-display mt-1">
                    {detailLoading ? 'Loading detail...' : taskDetail?.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedTaskId(null)}
                  className="p-2 text-gray-400 hover:text-gray-700 rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {detailLoading ? (
                  <div className="py-20 text-center text-[#5A5F6B]">
                    Loading task blocks and details...
                  </div>
                ) : taskDetail ? (
                  <>
                    {/* Status Toggle Actions */}
                    <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#DEDEE2] flex items-center justify-between">
                      <div className="text-xs text-[#5A5F6B]">
                        Current status:{' '}
                        <span className="font-semibold text-[#123332]">{taskDetail.status}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {taskDetail.status !== 'published' && (
                          <button
                            onClick={() => handleStatusChange(taskDetail.id, 'published')}
                            className="px-3 py-1.5 bg-[#166534] hover:bg-[#14532D] text-white text-xs font-semibold rounded-lg transition"
                          >
                            Publish
                          </button>
                        )}
                        {taskDetail.status !== 'draft' && (
                          <button
                            onClick={() => handleStatusChange(taskDetail.id, 'draft')}
                            className="px-3 py-1.5 bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] text-xs font-semibold rounded-lg transition"
                          >
                            Set to Draft
                          </button>
                        )}
                        {taskDetail.status !== 'archived' && (
                          <button
                            onClick={() => handleStatusChange(taskDetail.id, 'archived')}
                            className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-semibold rounded-lg transition"
                          >
                            Archive (Soft Delete)
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Metadata summary & Edit Mode */}
                    <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#DEDEE2] space-y-4">
                      <div className="flex items-center justify-between border-b pb-2">
                        <span className="text-xs font-bold text-[#123332] uppercase tracking-wider">
                          Task Configuration
                        </span>
                        {!isEditingTask ? (
                          <button
                            onClick={() => setIsEditingTask(true)}
                            className="flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-[#F4F4F5] border border-[#DEDEE2] rounded-lg text-xs font-semibold text-[#123332] transition"
                          >
                            <Edit2 size={13} />
                            <span>Edit Task</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setIsEditingTask(false)}
                              className="px-2.5 py-1 text-xs text-gray-500 hover:text-gray-800"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleSaveTaskEdit}
                              disabled={savingTask}
                              className="flex items-center gap-1.5 px-3 py-1 bg-[#123332] text-white rounded-lg text-xs font-semibold hover:bg-[#1B4745] transition"
                            >
                              <Save size={13} />
                              <span>{savingTask ? 'Saving...' : 'Save Changes'}</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {isEditingTask ? (
                        <div className="space-y-3 text-xs">
                          <div>
                            <label className="block font-semibold mb-1 text-[#123332]">Task Title</label>
                            <input
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                            />
                          </div>
                          <div>
                            <label className="block font-semibold mb-1 text-[#123332]">Summary</label>
                            <textarea
                              value={editSummary}
                              onChange={(e) => setEditSummary(e.target.value)}
                              rows={2}
                              className="w-full px-3 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                            />
                          </div>
                          <div className="grid grid-cols-4 gap-2">
                            <div>
                              <label className="block font-semibold mb-1 text-[#123332]">Stage</label>
                              <select
                                value={editStage}
                                onChange={(e) => setEditStage(e.target.value)}
                                className="w-full px-2 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                              >
                                {stages.map((s) => (
                                  <option key={s.id} value={s.key}>
                                    {s.title}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block font-semibold mb-1 text-[#123332]">Province</label>
                              <select
                                value={editProvince}
                                onChange={(e) => setEditProvince(e.target.value)}
                                className="w-full px-2 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                              >
                                <option value="All">All Canada</option>
                                <option value="ON">Ontario (ON)</option>
                                <option value="BC">British Columbia (BC)</option>
                                <option value="AB">Alberta (AB)</option>
                                <option value="QC">Quebec (QC)</option>
                                <option value="MB">Manitoba (MB)</option>
                                <option value="SK">Saskatchewan (SK)</option>
                                <option value="NS">Nova Scotia (NS)</option>
                                <option value="NB">New Brunswick (NB)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block font-semibold mb-1 text-[#123332]">Serial / Order #</label>
                              <input
                                type="number"
                                min="0"
                                value={editSortOrder}
                                onChange={(e) => setEditSortOrder(parseInt(e.target.value) || 0)}
                                className="w-full px-2.5 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                              />
                            </div>
                            <div>
                              <label className="block font-semibold mb-1 text-[#123332]">Location Mode</label>
                              <select
                                value={editLocationMode}
                                onChange={(e) => setEditLocationMode(e.target.value)}
                                className="w-full px-2 py-2 bg-white border border-[#DEDEE2] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#123332]"
                              >
                                <option value="none">None</option>
                                <option value="nearby">Nearby Place</option>
                                <option value="online">Online Only</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-4 gap-2 text-xs">
                          <div className="p-2.5 bg-white border border-[#E9E9E9] rounded-lg">
                            <span className="text-[#5A5F6B]">Stage:</span>
                            <div className="font-semibold text-[#123332] mt-0.5 truncate">
                              {taskDetail.stage_title || taskDetail.stage_key}
                            </div>
                          </div>
                          <div className="p-2.5 bg-white border border-[#E9E9E9] rounded-lg">
                            <span className="text-[#5A5F6B]">Province:</span>
                            <div className="font-semibold text-[#123332] mt-0.5">
                              {taskDetail.province || taskDetail.province_code || 'All Canada'}
                            </div>
                          </div>
                          <div className="p-2.5 bg-white border border-[#E9E9E9] rounded-lg">
                            <span className="text-[#5A5F6B]">Serial / Order #:</span>
                            <div className="font-semibold text-[#123332] mt-0.5">
                              #{taskDetail.sort_order ?? 0}
                            </div>
                          </div>
                          <div className="p-2.5 bg-white border border-[#E9E9E9] rounded-lg">
                            <span className="text-[#5A5F6B]">Location Mode:</span>
                            <div className="font-semibold text-[#123332] mt-0.5 capitalize">
                              {taskDetail.location_mode}
                            </div>
                          </div>
                        </div>
                      )}

                      {taskDetail.summary && !isEditingTask && (
                        <div className="text-xs text-[#5A5F6B] leading-relaxed pt-2 border-t border-gray-100">
                          {taskDetail.summary}
                        </div>
                      )}
                    </div>

                    {/* Why reasons (Rules engine) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#123332] uppercase tracking-wider">
                          Why you're seeing this (Rules engine)
                        </h4>
                        <span className="text-[11px] text-[#5A5F6B]">Mobile personalization tags</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(taskDetail.why && taskDetail.why.length > 0) ? (
                          taskDetail.why.map((w, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#E2ECEB] text-[#123332] text-xs font-medium rounded-lg group"
                            >
                              <span>{w}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveWhyTag(w)}
                                className="text-gray-400 hover:text-red-600 transition"
                                title="Remove tag"
                              >
                                ✕
                              </button>
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-gray-400 italic">No rules tags assigned yet.</span>
                        )}
                      </div>
                      <form onSubmit={handleAddWhyTag} className="flex gap-2 pt-1">
                        <input
                          type="text"
                          placeholder="Add new rule reason (e.g. You told us: permanent resident)..."
                          value={newWhyTag}
                          onChange={(e) => setNewWhyTag(e.target.value)}
                          className="flex-1 px-3 py-1.5 text-xs bg-[#F9FAFB] border border-[#DEDEE2] rounded-lg focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#123332]"
                        />
                        <button
                          type="submit"
                          disabled={savingWhy || !newWhyTag.trim()}
                          className="px-3 py-1.5 bg-[#123332] text-white rounded-lg text-xs font-semibold hover:bg-[#1B4745] disabled:opacity-50 transition"
                        >
                          {savingWhy ? 'Adding...' : '+ Add Tag'}
                        </button>
                      </form>
                    </div>

                    {/* Checklist Items with Add, Toggle, and Delete */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <h4 className="text-xs font-bold text-[#123332] uppercase tracking-wider">
                            Checklist Items ({taskDetail.checklist?.length || 0})
                          </h4>
                          {/* Master Checklist ON / OFF Toggle Button */}
                          <button
                            type="button"
                            onClick={() => setChecklistEnabled(!checklistEnabled)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition border ${
                              checklistEnabled
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-2xs'
                                : 'bg-gray-100 text-gray-500 border-gray-300'
                            }`}
                            title="Turn checklist ON or OFF for this task"
                          >
                            <span className={`w-2 h-2 rounded-full ${checklistEnabled ? 'bg-emerald-600' : 'bg-gray-400'}`} />
                            <span>Checklist: {checklistEnabled ? 'ON' : 'OFF'}</span>
                          </button>
                        </div>
                        <span className="text-[11px] text-[#5A5F6B]">User checkable steps</span>
                      </div>

                      {!checklistEnabled ? (
                        <div className="p-3 bg-gray-50 border border-dashed rounded-lg text-xs text-gray-500 flex items-center justify-between">
                          <span>Checklist is turned <strong>OFF</strong> for this task (disabled in app).</span>
                          <button
                            type="button"
                            onClick={() => setChecklistEnabled(true)}
                            className="text-xs text-[#123332] font-bold hover:underline"
                          >
                            Turn ON
                          </button>
                        </div>
                      ) : (
                        <>
                          {/* Add Checklist Item Form with per-person toggle */}
                          <form onSubmit={handleAddChecklistItem} className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              placeholder="Add new checklist requirement..."
                              value={newChecklistText}
                              onChange={(e) => setNewChecklistText(e.target.value)}
                              className="flex-1 px-3 py-1.5 text-xs bg-[#F9FAFB] border border-[#DEDEE2] rounded-lg focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#123332]"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setNewChecklistPerPerson(!newChecklistPerPerson)}
                                className={`px-2.5 py-1 text-xs rounded-lg border transition flex items-center gap-1 font-semibold ${
                                  newChecklistPerPerson
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                                    : 'bg-gray-50 text-gray-600 border-gray-200'
                                }`}
                                title="Toggle whether this checklist item applies per person"
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${newChecklistPerPerson ? 'bg-emerald-600' : 'bg-gray-400'}`} />
                                <span>Per person: {newChecklistPerPerson ? 'ON' : 'OFF'}</span>
                              </button>
                              <button
                                type="submit"
                                disabled={addingChecklist || !newChecklistText.trim()}
                                className="px-3.5 py-1.5 bg-[#123332] text-white rounded-lg text-xs font-semibold hover:bg-[#1B4745] disabled:opacity-50 transition"
                              >
                                {addingChecklist ? 'Adding...' : '+ Add'}
                              </button>
                            </div>
                          </form>

                          {/* Checklist List */}
                          <div className="space-y-1.5">
                            {taskDetail.checklist && taskDetail.checklist.length > 0 ? (
                              taskDetail.checklist.map((item) => (
                                <div
                                  key={item.id}
                                  className="group flex items-center justify-between p-2.5 bg-white border border-[#DEDEE2] rounded-lg text-xs hover:border-[#123332] transition"
                                >
                                  <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-2">
                                    <CheckCircle2 size={16} className="text-[#166534] flex-shrink-0" />
                                    <span className="text-[#123332] truncate">{item.text}</span>
                                    {/* Per Person Toggle Switch Button */}
                                    <button
                                      type="button"
                                      onClick={() => handleToggleChecklistPerPerson(item.id, !item.per_person)}
                                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 transition border ${
                                        item.per_person
                                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                          : 'bg-gray-50 text-gray-500 border-gray-200 hover:bg-gray-100'
                                      }`}
                                      title="Click to toggle Per Person ON / OFF"
                                    >
                                      <span className={`w-1.5 h-1.5 rounded-full ${item.per_person ? 'bg-emerald-600' : 'bg-gray-400'}`} />
                                      <span>Per person: {item.per_person ? 'ON' : 'OFF'}</span>
                                    </button>
                                  </div>
                                  <button
                                    onClick={() => handleDeleteChecklistItem(item.id)}
                                    className="text-gray-400 hover:text-red-600 opacity-60 group-hover:opacity-100 p-1 rounded transition"
                                    title="Delete item"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              ))
                            ) : (
                              <div className="p-4 text-center text-xs text-[#5A5F6B] bg-[#F9FAFB] rounded-lg border border-dashed">
                                No checklist items yet.
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Content Blocks with Add and Delete */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#123332] uppercase tracking-wider">
                          Content Blocks ({taskDetail.blocks?.length || 0})
                        </h4>
                        <button
                          onClick={() => setShowAddBlock(!showAddBlock)}
                          className="flex items-center gap-1 px-2.5 py-1 bg-[#123332] text-white rounded-lg text-xs font-semibold hover:bg-[#1B4745] transition"
                        >
                          <Plus size={13} />
                          <span>{showAddBlock ? 'Close' : 'Add Block'}</span>
                        </button>
                      </div>

                      {/* Add Block Expandable Form */}
                      {showAddBlock && (
                        <AddBlockVisualForm
                          loading={addingBlock}
                          onCancel={() => setShowAddBlock(false)}
                          onAdd={async (type, data) => {
                            if (!taskDetail) return;
                            setAddingBlock(true);
                            try {
                              await api.addContentBlock(taskDetail.id, { type, data });
                              setShowAddBlock(false);
                              const updated = await api.getTaskDetail(taskDetail.id);
                              setTaskDetail(updated);
                            } catch (err: any) {
                              alert(err?.message || 'Failed to add content block');
                            } finally {
                              setAddingBlock(false);
                            }
                          }}
                        />
                      )}

                      {/* Content Blocks List */}
                      <div className="space-y-3">
                        {taskDetail.blocks && taskDetail.blocks.length > 0 ? (
                          taskDetail.blocks.map((block) => (
                            <ContentBlockCard
                              key={block.id}
                              block={block}
                              onDelete={handleDeleteBlock}
                            />
                          ))
                        ) : (
                          <div className="p-6 text-center text-xs text-[#5A5F6B] bg-[#F9FAFB] rounded-xl border border-dashed">
                            No blocks added yet for this task.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Official Source */}
                    {taskDetail.source && (
                      <div className="p-4 bg-[#E3EFE8] rounded-xl border border-[#C5D8D7] text-xs space-y-1.5">
                        <div className="font-bold text-[#1F4A36]">Official Source</div>
                        <div className="text-[#123332] font-semibold">{taskDetail.source.title}</div>
                        <div className="text-gray-600">{taskDetail.source.publisher}</div>
                        {taskDetail.source.url && (
                          <a
                            href={taskDetail.source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#115E59] font-medium hover:underline pt-1"
                          >
                            <span>Verify source page</span>
                            <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    )}
                  </>
                ) : null}
              </div>
            </div>
          </div>
        )}

        {/* Create Task Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-lg font-bold text-[#123332] font-display">Create New Task</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-700">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#123332] mb-1">Task Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Open a Canadian Bank Account"
                    value={newTitle}
                    onChange={(e) => {
                      const val = e.target.value;
                      setNewTitle(val);
                      // Auto-generate clean identifier
                      const slug = val
                        .toLowerCase()
                        .trim()
                        .replace(/[^\w\s-]/g, '')
                        .replace(/[\s_-]+/g, '-')
                        .replace(/^-+|-+$/g, '');
                      setNewKey(slug);
                    }}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-[#115E59]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block font-semibold text-[#123332]">
                      System Key (Auto-Generated)
                    </label>
                    <span className="text-[11px] text-gray-400">App identifier</span>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. bank-account"
                    value={newKey}
                    onChange={(e) => setNewKey(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg font-mono text-gray-600 bg-gray-50 focus:bg-white focus:outline-none focus:border-[#115E59]"
                  />
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    💡 Auto-fills from the title. Used internally by the mobile app to sync with official sources.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-[#123332] mb-1">Stage</label>
                    <select
                      value={newStage}
                      onChange={(e) => setNewStage(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-[#115E59]"
                    >
                      {stages.map((s) => (
                        <option key={s.id} value={s.key}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#123332] mb-1">Target Province</label>
                    <select
                      value={newProvince}
                      onChange={(e) => setNewProvince(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-[#115E59]"
                    >
                      <option value="All">All Canada (Federal / National)</option>
                      <option value="ON">Ontario (ON)</option>
                      <option value="BC">British Columbia (BC)</option>
                      <option value="QC">Quebec (QC)</option>
                      <option value="MB">Manitoba (MB)</option>
                      <option value="AB">Alberta (AB)</option>
                      <option value="SK">Saskatchewan (SK)</option>
                      <option value="NS">Nova Scotia (NS)</option>
                      <option value="NB">New Brunswick (NB)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block font-semibold text-[#123332]">Task Serial / Order #</label>
                      <span className="text-[11px] text-gray-400">Position in stage</span>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={newSortOrder}
                      onChange={(e) => setNewSortOrder(parseInt(e.target.value) || 0)}
                      placeholder="1"
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-[#115E59]"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-[#123332] mb-1">Location Mode</label>
                    <select
                      value={newLocationMode}
                      onChange={(e) => setNewLocationMode(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-[#115E59]"
                    >
                      <option value="none">No Location Needed</option>
                      <option value="nearby">Nearby Services (Search in city)</option>
                      <option value="online">Done Online</option>
                    </select>
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="px-4 py-2 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg font-medium transition shadow-sm"
                  >
                    {creating ? 'Creating...' : 'Create Task'}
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
