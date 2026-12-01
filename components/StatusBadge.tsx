import React from 'react';
import { ContentStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: ContentStatus | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const norm = (status || '').toLowerCase();
  
  let bg = 'bg-gray-100 text-gray-700 border-gray-200';
  let label = status;

  switch (norm) {
    case 'published':
      bg = 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]';
      label = 'Published';
      break;
    case 'draft':
      bg = 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]';
      label = 'Draft';
      break;
    case 'in_review':
      bg = 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]';
      label = 'In Review';
      break;
    case 'archived':
      bg = 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB] line-through';
      label = 'Archived';
      break;
    case 'super_admin':
      bg = 'bg-[#E2ECEB] text-[#123332] border-[#C3D9D8] font-semibold';
      label = 'Super Admin';
      break;
    case 'editor':
      bg = 'bg-[#E0E7FF] text-[#3730A3] border-[#C7D2FE]';
      label = 'Editor';
      break;
    case 'reviewer':
      bg = 'bg-[#FDF4FF] text-[#86198F] border-[#F5D0FE]';
      label = 'Reviewer';
      break;
  }

  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center rounded-full border font-medium ${sizeClass} ${bg}`}>
      {label}
    </span>
  );
};
