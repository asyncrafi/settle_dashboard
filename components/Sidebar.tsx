'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Compass,
  Layers,
  UserCheck,
  FolderOpen,
  MapPin,
  Handshake,
  Settings,
  HelpCircle,
  BookOpen,
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: React.ReactNode;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const pathname = usePathname();

  const sections: NavSection[] = [
    {
      title: 'WORKSPACE',
      items: [
        { title: 'Dashboard', href: '/', icon: <LayoutDashboard size={19} /> },
        { title: 'Users', href: '/users', icon: <Users size={19} /> },
        { title: 'Stages', href: '/stages', icon: <Layers size={19} /> },
        { title: 'Personalization', href: '/screens', icon: <UserCheck size={19} /> },
      ],
    },
    {
      title: 'CONTENT MANAGEMENT',
      items: [
        { title: 'content library', href: '/tasks', icon: <FolderOpen size={19} /> },
        { title: 'Locations & Services', href: '/locations', icon: <MapPin size={19} /> },
        { title: 'Partners & sponsors', href: '/partners', icon: <Handshake size={19} /> },
        { title: 'Career Pathways', href: '/pathways', icon: <Compass size={19} /> },
      ],
    },
    {
      title: 'INSIGHTS',
      items: [
        { title: 'Admin Guide', href: '/guide', icon: <BookOpen size={19} /> },
        { title: 'Audit & Settings', href: '/audit', icon: <Settings size={19} /> },
        { title: 'Help & support', href: '/reports', icon: <HelpCircle size={19} /> },
      ],
    },
  ];

  return (
    <aside className="w-[280px] bg-white text-[#1E1E1E] flex flex-col flex-shrink-0 h-screen sticky top-0 left-0 border-r border-[#E9E9E9] z-30">
      {/* Brand Header & Logo */}
      <div className="h-[90px] flex items-center px-6 border-b border-[#E9E9E9]/50">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Settle Canada Logo"
            width={145}
            height={46}
            className="object-contain"
            priority
          />
        </Link>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {sections.map((sec, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="px-4 text-[13px] font-medium tracking-wider text-[#989898] uppercase font-ibm">
              {sec.title}
            </div>
            <div className="space-y-1">
              {sec.items.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`flex items-center gap-3.5 px-4 py-2.5 rounded-full text-[15px] font-sans transition-all ${
                      isActive
                        ? 'bg-[#123332] text-white font-normal shadow-sm'
                        : 'text-[#1E1E1E] font-light hover:bg-[#F4F4F5] hover:text-black'
                    }`}
                  >
                    <span className={isActive ? 'text-white' : 'text-[#2D2F33]'}>
                      {item.icon}
                    </span>
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};
