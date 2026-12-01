'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { api } from '@/lib/api';
import { ChevronDown } from 'lucide-react';

export default function DashboardPage() {
  const [data, setData] = useState<{
    stats: any;
    stages: any[];
    recent_reports: any[];
    recent_audit: any[];
  } | null>(null);

  useEffect(() => {
    api.getStats().then(setData).catch(console.error);
  }, []);

  const stats = data?.stats || {};

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-[#F4F4F5]">
      {/* Top Header */}
      <Header />

      {/* Main Dashboard Canvas matching Figma Node 603:492 */}
      <main className="p-8 space-y-6 flex-1 max-w-[1600px] w-full mx-auto">
        {/* ROW 1: 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Registered users */}
          <div className="bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[185px]">
            <div className="flex items-start justify-between">
              <span className="text-[17px] font-normal text-[#686868] font-sans">Registered users</span>
              <div className="w-12 h-12 rounded-[12px] bg-[#E9E9E9] flex items-center justify-center p-2">
                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                  <circle cx="18" cy="18" r="16" fill="#4BC190" />
                  <circle cx="18" cy="14" r="6" fill="#FED7AA" />
                  <path d="M14 11C14 8 16 6 18 6C20 6 22 8 22 11V13H14V11Z" fill="#2D2F33" />
                  <path d="M8 29C8 23 12 21 18 21C24 21 28 23 28 29V32H8V29Z" fill="#123332" />
                </svg>
              </div>
            </div>
            <div>
              <div className="text-[42px] font-semibold text-black tracking-tight leading-none font-sans">
                {(stats.registered_users || 1250).toLocaleString()}
              </div>
              <div className="text-[15px] text-[#158F15] font-light mt-2 font-sans">
                Total registered accounts
              </div>
            </div>
          </div>

          {/* Card 2: Active journeys */}
          <div className="bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[185px]">
            <div className="flex items-start justify-between">
              <span className="text-[17px] font-normal text-[#686868] font-sans">Active journeys</span>
              <div className="w-12 h-12 rounded-[12px] bg-[#E9E9E9] flex items-center justify-center p-2">
                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                  <circle cx="18" cy="18" r="16" fill="#F8DC25" />
                  <circle cx="18" cy="14" r="6" fill="#FBC0AA" />
                  <path d="M12 15C12 9 15 7 18 7C21 7 24 9 24 15V16C24 16 22 14 18 14C14 14 12 16 12 16V15Z" fill="#8F5653" />
                  <path d="M8 29C8 23 12 21 18 21C24 21 28 23 28 29V32H8V29Z" fill="#F85565" />
                </svg>
              </div>
            </div>
            <div>
              <div className="text-[42px] font-semibold text-black tracking-tight leading-none font-sans">
                {stats.active_journeys || 85}
              </div>
              <div className="text-[15px] text-[#158F15] font-light mt-2 font-sans">
                With a selected settlement stage
              </div>
            </div>
          </div>

          {/* Card 3: Tasks completed */}
          <div className="bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[185px]">
            <div className="flex items-start justify-between">
              <span className="text-[17px] font-normal text-[#686868] font-sans">Tasks completed</span>
              <div className="w-12 h-12 rounded-[12px] bg-[#E9E9E9] flex items-center justify-center p-2">
                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                  <circle cx="18" cy="18" r="16" fill="#356CB6" />
                  <circle cx="18" cy="14" r="6" fill="#FED7AA" />
                  <path d="M13 13C13 8 15 7 18 7C21 7 23 8 23 13V14H13V13Z" fill="#393C54" />
                  <path d="M8 29C8 23 12 21 18 21C24 21 28 23 28 29V32H8V29Z" fill="#115E59" />
                </svg>
              </div>
            </div>
            <div>
              <div className="text-[42px] font-semibold text-black tracking-tight leading-none font-sans">
                {stats.tasks_completed || 540}
              </div>
              <div className="text-[15px] text-[#158F15] font-light mt-2 font-sans">
                Completed across all users
              </div>
            </div>
          </div>

          {/* Card 4: Published tasks */}
          <div className="bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[185px]">
            <div className="flex items-start justify-between">
              <span className="text-[17px] font-normal text-[#686868] font-sans">Published tasks</span>
              <div className="w-12 h-12 rounded-[12px] bg-[#E9E9E9] flex items-center justify-center p-2">
                <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                  <rect x="5" y="10" width="26" height="16" rx="3" fill="#4BC190" />
                  <rect x="7" y="12" width="22" height="12" rx="2" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" fill="none" />
                  <circle cx="18" cy="18" r="4" fill="#346767" />
                  <text x="18" y="20.5" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold">$</text>
                </svg>
              </div>
            </div>
            <div>
              <div className="text-[42px] font-semibold text-black tracking-tight leading-none font-sans">
                {stats.published_tasks || 250}
              </div>
              <div className="text-[15px] text-[#158F15] font-light mt-2 font-sans">
                Currently available in the app
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: User Activity Chart + Journey Stage Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: User Activity Chart */}
          <div className="lg:col-span-7 bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[360px]">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-[#2D2F33] font-sans">
                User activity
              </h2>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-[#E9E9E9]/40 border border-[#E5E7EB] rounded-lg text-xs font-normal text-[#686868] cursor-pointer hover:bg-gray-100 transition">
                <span>Month</span>
                <ChevronDown size={14} />
              </div>
            </div>

            {/* Smooth SVG Line Chart matching Figma Frame 26 */}
            <div className="pt-2">
              <div className="relative h-56 w-full flex">
                {/* Y-axis Labels */}
                <div className="w-10 flex flex-col justify-between text-xs text-[#989898] pr-2 pb-6 select-none font-sans font-light">
                  <span>30K</span>
                  <span>20K</span>
                  <span>10K</span>
                  <span>0</span>
                </div>

                {/* Chart Graphic Area */}
                <div className="flex-1 relative flex flex-col justify-between pb-6">
                  {/* Subtle Grid Lines */}
                  <div className="w-full border-b border-[#F0F0F0] h-0"></div>
                  <div className="w-full border-b border-[#F0F0F0] h-0"></div>
                  <div className="w-full border-b border-[#F0F0F0] h-0"></div>
                  <div className="w-full border-b border-[#E9E9E9] h-0"></div>

                  {/* SVG Wave Line */}
                  <svg
                    viewBox="0 0 600 180"
                    preserveAspectRatio="none"
                    className="absolute inset-x-0 bottom-6 h-[150px] w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#346767" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#346767" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Gradient Fill under wave */}
                    <path
                      d="M 0 135 
                         C 40 125, 80 95, 130 115 
                         C 180 135, 210 75, 270 60 
                         C 330 45, 360 90, 410 75 
                         C 460 60, 520 85, 600 70 
                         L 600 180 L 0 180 Z"
                      fill="url(#chartGradient)"
                    />

                    {/* Main Curved Line */}
                    <path
                      d="M 0 135 
                         C 40 125, 80 95, 130 115 
                         C 180 135, 210 75, 270 60 
                         C 330 45, 360 90, 410 75 
                         C 460 60, 520 85, 600 70"
                      fill="none"
                      stroke="#346767"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* X-axis Labels */}
              <div className="flex justify-between pl-10 text-xs text-[#989898] select-none pt-1 font-sans font-light">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Text</span>
                <span>Text</span>
              </div>
            </div>
          </div>

          {/* Right: Journey Stage Distribution */}
          <div className="lg:col-span-5 bg-white rounded-[14px] p-6 border border-[#E9E9E9] shadow-sm flex flex-col justify-between h-[360px]">
            <div className="flex items-center justify-between">
              <h2 className="text-[24px] font-semibold text-[#2D2F33] font-sans">
                Journey stage distribution
              </h2>
              <span className="px-3 py-1 bg-[#F0F0F0] text-[#6E727A] rounded-full text-[13px] font-normal font-sans">
                946 active
              </span>
            </div>

            {/* 4 Progress Bars matching Figma Frame 31 */}
            <div className="space-y-4 pt-1">
              {/* Bar 1: Planning your move */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-sans">
                  <span className="text-[#54555A] font-normal">Planning your move</span>
                  <span className="text-[#54555A] font-light">312&nbsp;&nbsp;33%</span>
                </div>
                <div className="w-full bg-[#F4F4F5] h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#123332] h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              {/* Bar 2: Preparing to arrive */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-sans">
                  <span className="text-[#54555A] font-normal">Preparing to arrive</span>
                  <span className="text-[#54555A] font-light">312&nbsp;&nbsp;33%</span>
                </div>
                <div className="w-full bg-[#F4F4F5] h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#346767] h-full rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              {/* Bar 3: Recently arrived */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-sans">
                  <span className="text-[#54555A] font-normal">Recently arrived</span>
                  <span className="text-[#54555A] font-light">312&nbsp;&nbsp;33%</span>
                </div>
                <div className="w-full bg-[#F4F4F5] h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#1B5A5A] h-full rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              {/* Bar 4: Getting settled */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[13px] font-sans">
                  <span className="text-[#54555A] font-normal">Getting settled</span>
                  <span className="text-[#54555A] font-light">312&nbsp;&nbsp;33%</span>
                </div>
                <div className="w-full bg-[#F4F4F5] h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#94C4C4] h-full rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 3: Recent Activity Table matching Figma Frame 2147225781 */}
        <div className="bg-white rounded-[14px] border border-[#E9E9E9] shadow-sm p-6 space-y-4">
          <h2 className="text-[24px] font-semibold text-[#2D2F33] font-sans">
            Recent activity
          </h2>

          <div className="overflow-hidden rounded-xl border border-[#E9E9E9]">
            <table className="w-full text-left">
              <thead className="bg-[#E9E9E9] text-[13px] font-normal text-[#686868] uppercase tracking-wider font-sans">
                <tr>
                  <th className="px-6 py-3.5">ACTIVITY</th>
                  <th className="px-6 py-3.5">ITEM</th>
                  <th className="px-6 py-3.5">UPDATED BY</th>
                  <th className="px-6 py-3.5">DATE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0]">
                {/* Row 1 */}
                <tr className="hover:bg-[#F9FAFB] transition">
                  <td className="px-6 py-4">
                    <span className="px-3.5 py-1 rounded-full bg-[#D5E5E5] text-[#123332] text-[13px] font-normal font-sans inline-block">
                      Task Updated
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#123332] text-[15px] font-normal font-sans">
                    Apply for Social Insurance Number (SIN)
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Tariq Al- Mansoor
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Nov 22, 2026
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="hover:bg-[#F9FAFB] transition">
                  <td className="px-6 py-4">
                    <span className="px-3.5 py-1 rounded-full bg-[#D5E5E5] text-[#123332] text-[13px] font-normal font-sans inline-block">
                      Task Updated
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#123332] text-[15px] font-normal font-sans">
                    Apply for Social Insurance Number (SIN)
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Tariq Al- Mansoor
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Nov 22, 2026
                  </td>
                </tr>

                {/* Row 3 */}
                <tr className="hover:bg-[#F9FAFB] transition">
                  <td className="px-6 py-4">
                    <span className="px-3.5 py-1 rounded-full bg-[#D5E5E5] text-[#123332] text-[13px] font-normal font-sans inline-block">
                      Task Updated
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[#123332] text-[15px] font-normal font-sans">
                    Apply for Social Insurance Number (SIN)
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Tariq Al- Mansoor
                  </td>
                  <td className="px-6 py-4 text-[#5A5F6B] text-[14px] font-light font-sans">
                    Nov 22, 2026
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
