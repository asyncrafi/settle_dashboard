'use client';

import React, { useState } from 'react';
import {
  FileText,
  ListOrdered,
  CheckSquare,
  AlertTriangle,
  MapPin,
  HelpCircle,
  Award,
  ShieldCheck,
  Code2,
  Eye,
  Trash2,
  Plus,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Users2,
  Phone,
  Building2,
} from 'lucide-react';

export interface BlockItem {
  id: string;
  type: string;
  sort_order: number;
  data: any;
}

interface BlockRendererProps {
  block: BlockItem;
  onDelete: (id: string) => void;
}

export function ContentBlockCard({ block, onDelete }: BlockRendererProps) {
  const [showRawJson, setShowRawJson] = useState(false);

  const getBlockMeta = (type: string) => {
    switch (type) {
      case 'glance':
        return {
          title: 'At a Glance',
          icon: Eye,
          color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          badge: 'bg-emerald-100 text-emerald-800',
        };
      case 'steps':
        return {
          title: 'Action Steps',
          icon: ListOrdered,
          color: 'bg-blue-50 text-blue-700 border-blue-200',
          badge: 'bg-blue-100 text-blue-800',
        };
      case 'checklist':
        return {
          title: 'Required Documents / Checklist',
          icon: CheckSquare,
          color: 'bg-teal-50 text-teal-700 border-teal-200',
          badge: 'bg-teal-100 text-teal-800',
        };
      case 'warning':
        return {
          title: 'Important Alert / Warning',
          icon: AlertTriangle,
          color: 'bg-amber-50 text-amber-700 border-amber-200',
          badge: 'bg-amber-100 text-amber-800',
        };
      case 'official_source':
        return {
          title: 'Official Source / Legal Reference',
          icon: ShieldCheck,
          color: 'bg-purple-50 text-purple-700 border-purple-200',
          badge: 'bg-purple-100 text-purple-800',
        };
      case 'nearby':
        return {
          title: 'Nearby Physical Locations',
          icon: MapPin,
          color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          badge: 'bg-indigo-100 text-indigo-800',
        };
      case 'free_help':
        return {
          title: 'Free Settlement Help',
          icon: HelpCircle,
          color: 'bg-sky-50 text-sky-700 border-sky-200',
          badge: 'bg-sky-100 text-sky-800',
        };
      default:
        return {
          title: block.type.replace('_', ' ').toUpperCase(),
          icon: FileText,
          color: 'bg-gray-50 text-gray-700 border-gray-200',
          badge: 'bg-gray-100 text-gray-800',
        };
    }
  };

  const meta = getBlockMeta(block.type);
  const Icon = meta.icon;
  const data = block.data || {};

  const renderVisualContent = () => {
    // 1. glance type
    if (block.type === 'glance') {
      const rows = data.rows || data.items || [];
      const bullets = data.bullets || [];

      return (
        <div className="space-y-2">
          {rows.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {rows.map((row: any, i: number) => (
                <div key={i} className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    {row.label || `Field ${i + 1}`}
                  </span>
                  <span className="text-xs font-semibold text-[#123332]">
                    {row.value || (typeof row === 'string' ? row : JSON.stringify(row))}
                  </span>
                </div>
              ))}
            </div>
          )}
          {bullets.length > 0 && (
            <ul className="list-disc pl-4 space-y-1 text-xs text-[#123332]">
              {bullets.map((b: string, i: number) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    // 2. steps type
    if (block.type === 'steps') {
      const items = data.items || data.steps || [];
      return (
        <div className="space-y-2">
          {items.map((step: any, i: number) => {
            const isObj = typeof step === 'object' && step !== null;
            const title = isObj ? step.title || `Step ${i + 1}` : `Step ${i + 1}`;
            const desc = isObj ? step.description || step.text : step;

            return (
              <div key={i} className="flex gap-2.5 bg-white p-2.5 rounded-lg border border-gray-200">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#123332] text-white text-[10px] font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  {isObj && step.title && (
                    <div className="text-xs font-bold text-[#123332]">{title}</div>
                  )}
                  <div className="text-xs text-gray-700 leading-relaxed">{desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    // 3. warning type
    if (block.type === 'warning') {
      return (
        <div className="p-3 bg-amber-50/80 rounded-lg border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
          <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            {data.title && <div className="font-bold text-amber-950">{data.title}</div>}
            <div className="leading-relaxed">{data.text || data.message || JSON.stringify(data)}</div>
          </div>
        </div>
      );
    }

    // 4. official_source type
    if (block.type === 'official_source') {
      return (
        <div className="p-3 bg-purple-50/70 rounded-lg border border-purple-200 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-purple-900">{data.title || 'Official Document'}</span>
            {data.publisher && (
              <span className="px-2 py-0.5 bg-purple-200/70 text-purple-900 rounded font-semibold text-[10px]">
                {data.publisher}
              </span>
            )}
          </div>
          {data.url && (
            <a
              href={data.url}
              target="_blank"
              rel="noreferrer"
              className="text-purple-700 font-medium hover:underline block truncate text-[11px]"
            >
              {data.url}
            </a>
          )}
          {data.note && <div className="text-gray-600 italic text-[11px]">{data.note}</div>}
        </div>
      );
    }

    // 5. checklist or items
    if (block.type === 'checklist') {
      const items = data.items || [];
      return (
        <div className="space-y-1.5">
          {items.map((item: any, i: number) => (
            <div key={i} className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 text-xs">
              <CheckSquare size={14} className="text-teal-600 shrink-0" />
              <span className="text-gray-800">{typeof item === 'string' ? item : item.text || JSON.stringify(item)}</span>
            </div>
          ))}
        </div>
      );
    }

    // 6. free_help (Help near you, settlement agencies, licensed professionals, hotlines, tribunals)
    if (block.type === 'free_help') {
      const items = data.items || [];
      return (
        <div className="p-3 bg-sky-50/60 rounded-xl border border-sky-200 space-y-2 text-xs">
          {data.title && <div className="font-bold text-sky-950 text-sm">{data.title}</div>}
          {data.intro && <p className="text-gray-600 leading-relaxed text-[11px]">{data.intro}</p>}
          <div className="space-y-1.5 pt-1">
            {items.map((item: any, i: number) => {
              const itemTitleLower = (item.title || item.name || '').toLowerCase();
              const itemSubLower = (item.subtitle || item.body || item.note || '').toLowerCase();
              const isPhone = item.icon === 'phone' || itemTitleLower.includes('811') || itemTitleLower.includes('call') || itemTitleLower.includes('phone') || itemSubLower.includes('phone') || itemTitleLower.includes('tenant board');
              const isShield = item.icon === 'shield' || item.shield || itemTitleLower.includes('licensed');
              const isBuilding = item.icon === 'building' || itemTitleLower.includes('board') || itemTitleLower.includes('tribunal');

              return (
                <div key={i} className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-sky-100 shadow-2xs hover:border-sky-300 transition">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-full ${isPhone ? 'bg-emerald-50 text-emerald-700' : isShield ? 'bg-emerald-50 text-emerald-700' : isBuilding ? 'bg-purple-50 text-purple-700' : 'bg-sky-50 text-sky-700'}`}>
                      {isPhone ? (
                        <Phone size={15} />
                      ) : isShield ? (
                        <ShieldCheck size={15} />
                      ) : isBuilding ? (
                        <Building2 size={15} />
                      ) : (
                        <HelpCircle size={15} />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-[#123332] text-xs">{item.title || item.name}</div>
                      <div className="text-[11px] text-gray-500">{item.subtitle || item.body || item.note}</div>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-gray-400" />
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 7. Generic or text
    if (block.type === 'text') {
      return (
        <div className="bg-white p-3.5 rounded-lg border border-gray-200 text-xs text-gray-800 space-y-1.5 leading-relaxed">
          {data.title && (
            <div className="font-bold text-sm text-[#123332] pb-1 border-b border-gray-100">
              {data.title}
            </div>
          )}
          <div className="whitespace-pre-line text-gray-700">
            {data.paragraph || data.text || data.content || (typeof data === 'string' ? data : JSON.stringify(data))}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white p-3 rounded-lg border border-gray-200 text-xs text-gray-800 leading-relaxed">
        {data.text || data.content || (
          <div className="space-y-1">
            {Object.entries(data).map(([key, val]) => (
              <div key={key} className="flex items-start gap-2">
                <span className="font-bold capitalize text-gray-500 shrink-0 w-20">{key}:</span>
                <span className="text-[#123332]">{typeof val === 'string' ? val : JSON.stringify(val)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gray-50/70 rounded-xl border border-gray-200 overflow-hidden shadow-2xs hover:border-gray-300 transition">
      {/* Header bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg border ${meta.color}`}>
            <Icon size={14} />
          </div>
          <div>
            <div className="font-bold text-xs text-[#123332]">{meta.title}</div>
            <div className="flex items-center gap-2 text-[10px] text-gray-400">
              <span className={`px-1.5 py-0.2 rounded font-mono font-medium ${meta.badge}`}>
                {block.type}
              </span>
              <span>• Order #{block.sort_order}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowRawJson(!showRawJson)}
            className="flex items-center gap-1 px-2 py-1 text-[11px] text-gray-500 hover:text-[#123332] hover:bg-gray-100 rounded transition"
            title="Toggle Raw JSON Mode"
          >
            <Code2 size={12} />
            <span>{showRawJson ? 'Visual View' : 'Raw JSON'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(block.id)}
            className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
            title="Delete block"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Body content */}
      <div className="p-3">
        {showRawJson ? (
          <pre className="text-[11px] bg-white p-3 rounded-lg border border-gray-200 font-mono text-gray-800 overflow-x-auto max-h-48">
            {JSON.stringify(block.data, null, 2)}
          </pre>
        ) : (
          renderVisualContent()
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------
// Visual Add Block Form (No JSON coding required for non-tech users!)
// ------------------------------------------------------------------
interface AddBlockFormProps {
  onAdd: (type: string, data: any) => Promise<void>;
  onCancel: () => void;
  loading: boolean;
}

export function AddBlockVisualForm({ onAdd, onCancel, loading }: AddBlockFormProps) {
  const [blockType, setBlockType] = useState('steps');

  // Form states per type
  // 1. Steps
  const [stepsList, setStepsList] = useState<string[]>(['Verify documents', 'Submit online']);
  const [stepInput, setStepInput] = useState('');

  // 2. Glance
  const [glanceRows, setGlanceRows] = useState<{ label: string; value: string }[]>([
    { label: 'Cost', value: 'Free' },
    { label: 'Where', value: 'Online or Service Canada' },
  ]);
  const [newLabel, setNewLabel] = useState('');
  const [newValue, setNewValue] = useState('');

  // 3. Warning
  const [warnTitle, setWarnTitle] = useState('Important Reminder');
  const [warnText, setWarnText] = useState('Ensure your document is signed and valid before submission.');

  // 4. Official Source
  const [sourceTitle, setSourceTitle] = useState('');
  const [sourcePublisher, setSourcePublisher] = useState('IRCC');
  const [sourceUrl, setSourceUrl] = useState('');

  // 5. Checklist
  const [checklistItems, setChecklistItems] = useState<string[]>(['Original Passport', 'Landing Confirmation (COPR)']);
  const [checkInput, setCheckInput] = useState('');

  // 6. Text
  const [textTitle, setTextTitle] = useState('');
  const [textContent, setTextContent] = useState('');

  // 7. Free Help & Partners
  const [helpTitle, setHelpTitle] = useState('Help near you');
  const [helpIntro, setHelpIntro] = useState('No office visit is needed. If something is wrong with your card or case, a settlement worker can help you understand your options.');
  const [helpItems, setHelpItems] = useState<{ title: string; subtitle: string; icon?: string; shield?: boolean }[]>([
    { title: 'Licensed immigration professionals', subtitle: 'For questions about your own case', icon: 'shield', shield: true },
  ]);
  const [newHelpName, setNewHelpName] = useState('');
  const [newHelpSubtitle, setNewHelpSubtitle] = useState('');
  const [newHelpIcon, setNewHelpIcon] = useState<'phone' | 'shield' | 'building' | 'help'>('phone');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let dataPayload: any = {};

    if (blockType === 'steps') {
      dataPayload = { items: stepsList };
    } else if (blockType === 'glance') {
      dataPayload = { rows: glanceRows };
    } else if (blockType === 'warning') {
      dataPayload = { title: warnTitle, text: warnText };
    } else if (blockType === 'official_source') {
      dataPayload = { title: sourceTitle, publisher: sourcePublisher, url: sourceUrl };
    } else if (blockType === 'checklist') {
      dataPayload = { items: checklistItems };
    } else if (blockType === 'free_help') {
      dataPayload = {
        title: helpTitle,
        intro: helpIntro,
        items: helpItems,
      };
    } else {
      dataPayload = {
        title: textTitle.trim() || undefined,
        paragraph: textContent.trim(),
        text: textContent.trim(),
      };
    }

    await onAdd(blockType, dataPayload);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded-xl border-2 border-[#123332]/20 shadow-md space-y-4 text-xs">
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <div>
          <div className="font-bold text-[#123332] text-sm">Add New Content Block</div>
          <p className="text-[11px] text-gray-500">Pick what you want to add. No code or JSON syntax needed.</p>
        </div>
        <button type="button" onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          ✕
        </button>
      </div>

      {/* Block Type Picker Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {[
          { key: 'steps', title: 'Action Steps', desc: 'Step 1, 2, 3...', icon: ListOrdered },
          { key: 'glance', title: 'At a Glance', desc: 'Cost, location, etc.', icon: Eye },
          { key: 'free_help', title: 'Help & Partners', desc: 'Settlement or Legal', icon: Users2 },
          { key: 'warning', title: 'Warning / Alert', desc: 'Important deadlines', icon: AlertTriangle },
          { key: 'checklist', title: 'Checklist', desc: 'Required papers', icon: CheckSquare },
          { key: 'official_source', title: 'Gov Source', desc: 'IRCC or provincial link', icon: ShieldCheck },
          { key: 'text', title: 'Rich Text', desc: 'General info text', icon: FileText },
        ].map((item) => {
          const ItemIcon = item.icon;
          const isSelected = blockType === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setBlockType(item.key)}
              className={`p-2.5 rounded-lg border text-left transition flex flex-col gap-1 ${
                isSelected
                  ? 'border-[#123332] bg-[#E2ECEB] text-[#123332] ring-1 ring-[#123332]'
                  : 'border-gray-200 bg-white hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold text-xs">
                <ItemIcon size={14} className={isSelected ? 'text-[#123332]' : 'text-gray-500'} />
                <span>{item.title}</span>
              </div>
              <span className="text-[10px] text-gray-500">{item.desc}</span>
            </button>
          );
        })}
      </div>

      {/* Visual Form Fields according to selected type */}
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
        {/* STEPS FORM */}
        {blockType === 'steps' && (
          <div className="space-y-2">
            <label className="block font-bold text-[#123332]">Step-by-Step Instructions</label>
            <div className="space-y-1.5">
              {stepsList.map((st, i) => (
                <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-gray-200">
                  <span className="w-5 h-5 flex items-center justify-center bg-[#123332] text-white rounded-full text-[10px] font-bold">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-gray-800">{st}</span>
                  <button
                    type="button"
                    onClick={() => setStepsList(stepsList.filter((_, idx) => idx !== i))}
                    className="text-red-500 hover:text-red-700 p-0.5"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Type next step here..."
                value={stepInput}
                onChange={(e) => setStepInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (stepInput.trim()) {
                      setStepsList([...stepsList, stepInput.trim()]);
                      setStepInput('');
                    }
                  }
                }}
                className="flex-1 px-3 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#123332]"
              />
              <button
                type="button"
                onClick={() => {
                  if (stepInput.trim()) {
                    setStepsList([...stepsList, stepInput.trim()]);
                    setStepInput('');
                  }
                }}
                className="px-3 py-1.5 bg-[#123332] text-white rounded-lg font-semibold"
              >
                + Add Step
              </button>
            </div>
          </div>
        )}

        {/* GLANCE FORM */}
        {blockType === 'glance' && (
          <div className="space-y-2">
            <label className="block font-bold text-[#123332]">Summary Fields (Key / Value)</label>
            <div className="space-y-1.5">
              {glanceRows.map((r, i) => (
                <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-gray-200">
                  <span className="font-bold text-[#123332] w-28 truncate">{r.label}:</span>
                  <span className="flex-1 text-gray-700">{r.value}</span>
                  <button
                    type="button"
                    onClick={() => setGlanceRows(glanceRows.filter((_, idx) => idx !== i))}
                    className="text-red-500 hover:text-red-700 p-0.5"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Label (e.g. Processing time)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="w-1/3 px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none"
              />
              <input
                type="text"
                placeholder="Value (e.g. 2-3 weeks)"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                className="flex-1 px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (newLabel.trim() && newValue.trim()) {
                    setGlanceRows([...glanceRows, { label: newLabel.trim(), value: newValue.trim() }]);
                    setNewLabel('');
                    setNewValue('');
                  }
                }}
                className="px-3 py-1.5 bg-[#123332] text-white rounded-lg font-semibold"
              >
                + Add
              </button>
            </div>
          </div>
        )}

        {/* WARNING FORM */}
        {blockType === 'warning' && (
          <div className="space-y-2">
            <div>
              <label className="block font-semibold mb-1 text-gray-700">Alert Title</label>
              <input
                type="text"
                value={warnTitle}
                onChange={(e) => setWarnTitle(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1 text-gray-700">Alert Message</label>
              <textarea
                rows={3}
                value={warnText}
                onChange={(e) => setWarnText(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
              />
            </div>
          </div>
        )}

        {/* OFFICIAL SOURCE FORM */}
        {blockType === 'official_source' && (
          <div className="space-y-2">
            <div>
              <label className="block font-semibold mb-1 text-gray-700">Source Title *</label>
              <input
                type="text"
                placeholder="e.g. Application for Health Card (OHIP)"
                value={sourceTitle}
                onChange={(e) => setSourceTitle(e.target.value)}
                required
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1 text-gray-700">Publisher</label>
                <input
                  type="text"
                  placeholder="e.g. Government of Ontario"
                  value={sourcePublisher}
                  onChange={(e) => setSourcePublisher(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1 text-gray-700">Official URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* CHECKLIST FORM */}
        {blockType === 'checklist' && (
          <div className="space-y-2">
            <label className="block font-bold text-[#123332]">Required Paperwork / Items</label>
            <div className="space-y-1.5">
              {checklistItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-white p-2 rounded border border-gray-200">
                  <CheckSquare size={14} className="text-teal-600 shrink-0" />
                  <span className="flex-1 text-gray-800">{item}</span>
                  <button
                    type="button"
                    onClick={() => setChecklistItems(checklistItems.filter((_, idx) => idx !== i))}
                    className="text-red-500 hover:text-red-700 p-0.5"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                placeholder="Add required item..."
                value={checkInput}
                onChange={(e) => setCheckInput(e.target.value)}
                className="flex-1 px-3 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  if (checkInput.trim()) {
                    setChecklistItems([...checklistItems, checkInput.trim()]);
                    setCheckInput('');
                  }
                }}
                className="px-3 py-1.5 bg-[#123332] text-white rounded-lg font-semibold"
              >
                + Add
              </button>
            </div>
          </div>
        )}

        {/* TEXT FORM */}
        {blockType === 'text' && (
          <div className="space-y-3">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Title (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Overview or Important Note"
                value={textTitle}
                onChange={(e) => setTextTitle(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#123332]"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Paragraph Content *</label>
              <textarea
                rows={4}
                required
                placeholder="Write helpful explanation, background information, or guidelines here..."
                value={textContent}
                onChange={(e) => setTextContent(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#123332]"
              />
            </div>
          </div>
        )}

        {/* FREE HELP FORM */}
        {blockType === 'free_help' && (
          <div className="space-y-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Section Title</label>
              <input
                type="text"
                placeholder="e.g. Help near you, Free tenant help near you, Care near you while you wait"
                value={helpTitle}
                onChange={(e) => setHelpTitle(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#123332]"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-1">Introduction / Subtitle</label>
              <textarea
                rows={2}
                placeholder="e.g. No office visit is needed. If something's wrong with your card or case, a settlement worker can help you understand your options."
                value={helpIntro}
                onChange={(e) => setHelpIntro(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#123332]"
              />
            </div>

            {/* Quick 1-Click Presets */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Quick Presets (Figma Standard Cards)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    title: 'Licensed immigration professionals',
                    subtitle: 'For questions about your own case',
                    icon: 'shield',
                    shield: true,
                    label: '🛡️ Licensed Immig. Pros',
                  },
                  {
                    title: 'Landlord and Tenant Board',
                    subtitle: 'Online and by phone',
                    icon: 'phone',
                    label: '📞 Landlord & Tenant Board',
                  },
                  {
                    title: 'Health811 • call 811',
                    subtitle: 'Talk to a nurse, 24/7',
                    icon: 'phone',
                    label: '📞 Health811 (Nurse 24/7)',
                  },
                  {
                    title: '211 Ontario',
                    subtitle: 'Community, social & government health services',
                    icon: 'phone',
                    label: '📞 211 Community Help',
                  },
                  {
                    title: 'Community legal clinic',
                    subtitle: 'Free legal advice for low-income tenants',
                    icon: 'help',
                    label: '🤝 Legal Clinic',
                  },
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (!helpItems.some((item) => item.title === preset.title)) {
                        setHelpItems([
                          ...helpItems,
                          {
                            title: preset.title,
                            subtitle: preset.subtitle,
                            icon: preset.icon,
                            shield: preset.shield,
                          },
                        ]);
                      }
                    }}
                    className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-medium transition"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards List */}
            <div className="space-y-2">
              <label className="block font-semibold text-gray-700">Services & Helplines Listed ({helpItems.length})</label>
              {helpItems.map((item, idx) => {
                const isPhone = item.icon === 'phone' || item.title.toLowerCase().includes('811') || item.title.toLowerCase().includes('tenant board');
                const isShield = item.icon === 'shield' || item.shield || item.title.toLowerCase().includes('licensed');
                const isBuilding = item.icon === 'building';

                return (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                      <div className={`p-1.5 rounded-full ${isPhone ? 'bg-emerald-50 text-emerald-700' : isShield ? 'bg-emerald-50 text-emerald-700' : isBuilding ? 'bg-purple-50 text-purple-700' : 'bg-sky-50 text-sky-700'}`}>
                        {isPhone ? <Phone size={14} /> : isShield ? <ShieldCheck size={14} /> : isBuilding ? <Building2 size={14} /> : <HelpCircle size={14} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-[#123332] truncate">{item.title}</div>
                        <div className="text-[11px] text-gray-500 truncate">{item.subtitle}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHelpItems(helpItems.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700 p-0.5 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}

              {/* Add Custom Card Form */}
              <div className="p-3 bg-gray-50 rounded-xl border border-dashed border-gray-300 space-y-2 mt-2">
                <span className="text-[11px] font-bold text-gray-600 block uppercase tracking-wider">
                  Add Custom Helpline / Board / Service Card
                </span>
                
                {/* Icon Picker */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-gray-500 text-[11px] font-semibold">Icon Type:</span>
                  {[
                    { key: 'phone', label: '📞 Phone / Call', icon: Phone },
                    { key: 'shield', label: '🛡️ Licensed / Verified', icon: ShieldCheck },
                    { key: 'building', label: '🏛️ Tribunal / Board', icon: Building2 },
                    { key: 'help', label: '🤝 Agency / Support', icon: HelpCircle },
                  ].map((ic) => (
                    <button
                      key={ic.key}
                      type="button"
                      onClick={() => setNewHelpIcon(ic.key as any)}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium border transition ${
                        newHelpIcon === ic.key
                          ? 'bg-[#123332] text-white border-[#123332]'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                      }`}
                    >
                      {ic.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="e.g. Landlord and Tenant Board"
                    value={newHelpName}
                    onChange={(e) => setNewHelpName(e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none text-xs"
                  />
                  <input
                    type="text"
                    placeholder="e.g. Online and by phone"
                    value={newHelpSubtitle}
                    onChange={(e) => setNewHelpSubtitle(e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg focus:outline-none text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (newHelpName.trim()) {
                      setHelpItems([
                        ...helpItems,
                        {
                          title: newHelpName.trim(),
                          subtitle: newHelpSubtitle.trim(),
                          icon: newHelpIcon,
                          shield: newHelpIcon === 'shield',
                        },
                      ]);
                      setNewHelpName('');
                      setNewHelpSubtitle('');
                    }
                  }}
                  className="px-3 py-1.5 bg-[#123332] text-white rounded-lg text-xs font-semibold hover:bg-[#1B4745] transition flex items-center gap-1"
                >
                  <Plus size={13} />
                  <span>Add Card</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 rounded-lg text-xs font-medium text-gray-700"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-1.5 bg-[#123332] hover:bg-[#1B4745] text-white rounded-lg text-xs font-bold transition shadow-sm"
        >
          {loading ? 'Adding Block...' : 'Save Block to App'}
        </button>
      </div>
    </form>
  );
}
