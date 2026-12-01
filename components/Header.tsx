'use client';

import React, { useState } from 'react';
import { Search, Bell } from 'lucide-react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = () => {
  const [searchVal, setSearchVal] = useState('');

  return (
    <header className="h-[90px] bg-white border-b border-[#E9E9E9] px-8 flex items-center justify-between sticky top-0 z-20">
      {/* Search Input Box matching Figma node 603:492 */}
      <div className="relative w-80">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#989898]" size={17} />
        <input
          type="text"
          placeholder="Search Task..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-11 pr-5 py-2.5 text-sm bg-[#E9E9E9]/70 text-[#1E1E1E] placeholder-[#989898] rounded-full focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#123332] transition font-sans"
        />
      </div>

      {/* Right User & Notification Elements */}
      <div className="flex items-center gap-6">
        {/* Notification Bell with red badge */}
        <button
          className="relative w-10 h-10 rounded-full bg-[#F4F4F5] hover:bg-[#E9E9E9] flex items-center justify-center text-[#2D2F33] transition"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#F15B5B]"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer select-none">
          {/* Avatar with yellow/blonde hair & red top matching Figma */}
          <div className="w-11 h-11 rounded-full overflow-hidden bg-[#FED7AA] border-2 border-white shadow-sm flex items-center justify-center relative">
            <svg viewBox="0 0 44 44" fill="none" className="w-full h-full">
              <circle cx="22" cy="22" r="22" fill="#FED7AA" />
              {/* Hair */}
              <path d="M12 18C12 12 16 7 22 7C28 7 32 12 32 18C32 23 30 25 30 25C30 25 28 20 28 17C28 15 25 14 22 14C19 14 16 15 16 17C16 20 14 25 14 25C14 25 12 23 12 18Z" fill="#F8DC25" />
              {/* Face */}
              <circle cx="22" cy="20" r="7" fill="#FBC0AA" />
              {/* Eyes */}
              <circle cx="19.5" cy="19.5" r="1" fill="#1E1E1E" />
              <circle cx="24.5" cy="19.5" r="1" fill="#1E1E1E" />
              {/* Smile */}
              <path d="M20.5 22.5C21 23.2 23 23.2 23.5 22.5" stroke="#8F5653" strokeWidth="0.8" strokeLinecap="round" />
              {/* Red Shirt */}
              <path d="M13 36C13 30 17 28 22 28C27 28 31 30 31 36V44H13V36Z" fill="#F85565" />
              {/* Hands near face */}
              <ellipse cx="17" cy="25" rx="2" ry="3" fill="#FBC0AA" />
              <ellipse cx="27" cy="25" rx="2" ry="3" fill="#FBC0AA" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[16px] font-medium text-[#123332] leading-tight font-sans">
              Sarah Jessie
            </span>
            <span className="text-[12px] text-[#989898] leading-tight mt-0.5 font-sans font-light">
              Sarah@gmail.com
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
