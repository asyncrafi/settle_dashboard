'use client';

import React from 'react';
import { Header } from '@/components/Header';
import Link from 'next/link';
import {
  BookOpen,
  Layers,
  CheckSquare,
  MapPin,
  Compass,
  Handshake,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';

export default function GuidePage() {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#F4F4F5]">
      <Header />

      <main className="p-8 max-w-5xl mx-auto w-full space-y-8">
        {/* Banner */}
        <div className="bg-[#123332] text-white p-8 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-emerald-200">
              <Sparkles size={14} />
              <span>Settle Canada • Content Architecture &amp; Admin Handbook</span>
            </div>
            <h1 className="text-2xl font-bold font-display">How Data Flows into the Mobile App</h1>
            <p className="text-sm text-gray-300 max-w-2xl leading-relaxed">
              Welcome to the Settle Canada Admin Dashboard. Every piece of content you add or edit here updates the mobile app live without requiring an app store release. Here is everything you need to know in simple terms.
            </p>
          </div>
        </div>

        {/* Core Concepts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 1. What is a Stream */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#123332] flex items-center justify-center">
              <Compass size={20} />
            </div>
            <h3 className="font-bold text-base text-[#123332]">1. What is a "Stream"?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              A <strong>Stream</strong> is the overarching category of a newcomer's journey. There are 3 main streams in Canada:
            </p>
            <ul className="text-xs text-gray-700 space-y-2 bg-[#F9FAFB] p-3 rounded-lg border border-gray-100">
              <li>
                <strong>• Settling (Core):</strong> The default stream for PRs and immigrants already arrived or arriving soon (Banking, SIN, Health Card).
              </li>
              <li>
                <strong>• Pre-Arrival:</strong> For people still overseas preparing paperwork, packing, and tracking visas.
              </li>
              <li>
                <strong>• University &amp; College:</strong> Specialized stream with tasks tailored for international students (study permit rules, tuition, campus life).
              </li>
            </ul>
          </div>

          {/* 2. What is a Stage */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
              <Layers size={20} />
            </div>
            <h3 className="font-bold text-base text-[#123332]">2. What is a "Stage"?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              A <strong>Stage</strong> is a high-level milestone within a stream. Stages group related tasks together so users don't feel overwhelmed.
            </p>
            <div className="text-xs text-gray-700 space-y-1.5 bg-[#F9FAFB] p-3 rounded-lg border border-gray-100">
              <div>Examples of Stages:</div>
              <div className="font-semibold text-[#123332]">1. Status &amp; Arrival Documents</div>
              <div className="font-semibold text-[#123332]">2. Paperwork &amp; IDs</div>
              <div className="font-semibold text-[#123332]">3. Housing &amp; Leasing</div>
              <div className="font-semibold text-[#123332]">4. Health Care &amp; Insurance</div>
            </div>
            <p className="text-[11px] text-gray-500">
              Users progress through stages in order as they complete tasks.
            </p>
          </div>

          {/* 3. What is a Task */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
              <CheckSquare size={20} />
            </div>
            <h3 className="font-bold text-base text-[#123332]">3. What is a "Task"?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              A <strong>Task</strong> is an actionable guide screen the user follows. Each task belongs to one Stage.
            </p>
            <div className="text-xs text-gray-700 space-y-1.5 bg-[#F9FAFB] p-3 rounded-lg border border-gray-100">
              <div>What a task contains:</div>
              <div>• <strong>Checklist:</strong> User tickable boxes</div>
              <div>• <strong>At a Glance:</strong> Cost, where to do it</div>
              <div>• <strong>Action Steps:</strong> Step 1, 2, 3</div>
              <div>• <strong>Official Source:</strong> IRCC government links</div>
            </div>
            <p className="text-[11px] text-gray-500">
              Tasks can be Federal (all Canada) or Province-specific (ON, BC, QC, MB).
            </p>
          </div>
        </div>

        {/* Terminology Guide */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
          <h2 className="text-lg font-bold text-[#123332] font-display flex items-center gap-2">
            <Lightbulb size={20} className="text-amber-500" />
            <span>Glossary: What Do Technical Terms Mean?</span>
          </h2>

          <div className="divide-y divide-gray-100 text-xs">
            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-bold text-[#123332] md:w-48 shrink-0">
                Key / App Identifier (Slug)
              </span>
              <span className="text-gray-600 flex-1">
                A unique, lowercase label with hyphens (e.g. <code className="bg-gray-100 px-1 py-0.5 rounded font-mono text-gray-800">bank-account</code>). The dashboard now <strong>auto-generates</strong> this for you as you type the title, so you never have to worry about syntax!
              </span>
            </div>

            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-bold text-[#123332] md:w-48 shrink-0">
                Province Variant
              </span>
              <span className="text-gray-600 flex-1">
                Canada has federal rules and provincial rules. If health card is called <strong>OHIP</strong> in Ontario but <strong>MSP</strong> in BC and <strong>RAMQ</strong> in Quebec, you make 3 variants with the same key. The app automatically displays the right one based on the user's city!
              </span>
            </div>

            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-bold text-[#123332] md:w-48 shrink-0">
                Location Mode
              </span>
              <span className="text-gray-600 flex-1">
                Tells the mobile app whether to show a map pin or nearby search button:
                <br />
                • <strong>None:</strong> Pure reading task or paperwork.
                <br />
                • <strong>Nearby Place:</strong> Shows nearby Service Canada, banks, clinics based on GPS.
                <br />
                • <strong>Online:</strong> Done on an official website portal.
              </span>
            </div>

            <div className="py-3 flex flex-col md:flex-row md:items-center gap-2">
              <span className="font-bold text-[#123332] md:w-48 shrink-0">
                Content Status
              </span>
              <span className="text-gray-600 flex-1">
                • <strong className="text-emerald-700">Published:</strong> Live for all mobile users.
                <br />
                • <strong className="text-amber-700">Draft:</strong> Only visible in admin dashboard for editing.
                <br />
                • <strong className="text-blue-700">In Review:</strong> Under QA / legal verification.
                <br />
                • <strong className="text-gray-600">Archived:</strong> Soft-deleted, hidden from mobile app.
              </span>
            </div>
          </div>
        </div>

        {/* Step-by-Step Workflow for Admins */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs space-y-4">
          <h2 className="text-lg font-bold text-[#123332] font-display flex items-center gap-2">
            <BookOpen size={20} className="text-[#123332]" />
            <span>How to Add Content (3-Minute Walkthrough)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-200 space-y-2">
              <div className="font-bold text-sm text-[#123332]">Step 1: Check the Stage</div>
              <p className="text-gray-600 leading-relaxed">
                Go to <Link href="/stages" className="text-[#115E59] font-bold hover:underline">Stages</Link>. Find the stage where your new task fits (e.g. "Paperwork" or "Housing"). If needed, click <strong>+ Add Stage</strong>.
              </p>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-200 space-y-2">
              <div className="font-bold text-sm text-[#123332]">Step 2: Create the Task</div>
              <p className="text-gray-600 leading-relaxed">
                Go to <Link href="/tasks" className="text-[#115E59] font-bold hover:underline">Content Library</Link> and click <strong>+ Create Task</strong>. Type the title (e.g. "Open a Bank Account") — the key auto-fills. Select province and stage.
              </p>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-200 space-y-2">
              <div className="font-bold text-sm text-[#123332]">Step 3: Add Visual Blocks</div>
              <p className="text-gray-600 leading-relaxed">
                Click on the newly created task to open its side drawer. Use <strong>+ Add Block</strong> to visually add Action Steps, At a Glance, or Checklist items. When ready, click <strong>Publish</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* Quick Nav Footer */}
        <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950">
          <div className="flex items-center gap-2">
            <HelpCircle size={18} className="text-emerald-700" />
            <span>Need to jump straight to work?</span>
          </div>
          <div className="flex gap-3">
            <Link
              href="/stages"
              className="px-3 py-1.5 bg-white border border-emerald-200 text-[#123332] font-bold rounded-lg hover:bg-emerald-100 transition"
            >
              Explore Stages →
            </Link>
            <Link
              href="/tasks"
              className="px-3 py-1.5 bg-[#123332] text-white font-bold rounded-lg hover:bg-[#1B4745] transition"
            >
              Manage Tasks →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
