import React from 'react';
import { 
  Plus, 
  Check, 
  ChevronRight, 
  Scale, 
  AlertCircle, 
  FileText,
  History,
  Info
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, TabBar } from '../Shared';
import { motion } from 'framer-motion';

const TimelineItem = ({ 
  label, 
  date, 
  status = 'future', 
  isLast = false 
}: { 
  label: string, 
  date: string, 
  status?: 'done' | 'active' | 'future', 
  isLast?: boolean 
}) => (
  <div className="flex gap-3">
    <div className="flex flex-col items-center w-5 shrink-0">
      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 border-2 ${
        status === 'done' ? 'bg-[#34C759] border-[#34C759]' : 
        status === 'active' ? 'bg-[#FF6B00] border-[#FF6B00] shadow-[0_0_0_3px_rgba(255,107,0,0.2)]' : 
        'bg-white border-black/15'
      }`}>
        {status === 'done' && <Check size={8} color="white" strokeWidth={4} />}
      </div>
      {!isLast && <div className={`w-0.5 flex-1 my-0.5 ${status === 'done' ? 'bg-[#34C759]' : 'bg-black/10'}`} />}
    </div>
    <div className={`pb-4 ${isLast ? 'pb-0' : ''}`}>
      <div className={`text-[13px] font-bold tracking-tight leading-tight ${
        status === 'active' ? 'text-[#FF6B00]' : 
        status === 'future' ? 'text-black/35' : 
        'text-[#1C1C1E]'
      }`}>
        {label}
      </div>
      <div className="text-[11px] text-black/35 mt-1">{date}</div>
    </div>
  </div>
);

export default function CasesScreen(props: ScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      <div className="pt-14 pb-4 px-6 bg-[#E8E8ED] shrink-0">
        <div className="text-[26px] font-black text-[#1C1C1E] tracking-tighter leading-none uppercase">MY</div>
        <div className="text-[26px] font-black tracking-tighter uppercase mb-3 bg-gradient-to-r from-[#FF6B00] to-[#6B21A8] bg-clip-text text-transparent">CASES ›</div>
        
        <button className="flex items-center gap-2 bg-[#1C1C1E] rounded-[12px] px-4 py-2.5 active:scale-95 transition-transform shadow-md">
          <Plus size={14} color="white" strokeWidth={3} />
          <span className="text-[13px] font-extrabold text-white">Add case number</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4.5 py-4 space-y-4 pb-24 no-scrollbar">
        <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">1 Active case</div>

        {/* Active Case Card */}
        <div className="bg-white rounded-[18px] overflow-hidden shadow-md border border-black/[0.03]">
          <div className="p-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-[11px] font-bold text-black/35 mb-0.5">Case #DXB-2024-1847</div>
                <div className="text-[15px] font-black text-[#1C1C1E] tracking-tight">Tenancy Dispute</div>
                <div className="text-[11px] text-black/35 mt-0.5 font-medium italic">Dubai Civil Court · Rental Disputes Center</div>
              </div>
              <Badge variant="orange">Active</Badge>
            </div>

            {/* Timeline */}
            <div className="mb-4">
              <TimelineItem label="Case filed & accepted" date="Jan 10, 2025" status="done" />
              <TimelineItem label="First hearing completed" date="Feb 3, 2025" status="done" />
              <TimelineItem label="Next hearing — Mar 15" date="Dubai Civil Court · 10:00 AM" status="active" />
              <TimelineItem label="Judgment / settlement" date="Pending after Mar 15 hearing" status="future" isLast />
            </div>
          </div>

          {/* AI Explanation Box */}
          <div className="mx-4 mb-4 p-3.5 bg-[#EEF2FF] rounded-[12px]">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded-[6px] bg-[#1A56DB] flex items-center justify-center shrink-0">
                <Scale size={11} color="white" />
              </div>
              <span className="text-[11px] font-extrabold text-[#1A56DB] uppercase tracking-wider">What this means for you</span>
            </div>
            <p className="text-[12px] text-[#1E3A8A] leading-[1.6] font-medium">
              The judge has reviewed your case and both parties have submitted their initial arguments. At the <strong className="font-black text-[#1A56DB]">March 15 hearing</strong> you need to bring the original lease contract.
            </p>
          </div>

          {/* Action Card */}
          <div className="mx-4 mb-4 p-3.5 bg-[#FEF2F2] border-l-[3px] border-[#DC2626] rounded-[12px]">
            <div className="text-[11px] font-extrabold text-[#DC2626] uppercase tracking-wider mb-1.5">⚠ Action required — before Mar 10</div>
            <p className="text-[12px] text-[#7F1D1D] leading-[1.5] font-medium mb-3">
              Your lawyer must submit the amended claim with supporting documents to Dubai Courts before March 10, 2025.
            </p>
            <button className="bg-[#FF6B00] rounded-[10px] px-3.5 py-2 text-[12px] font-extrabold text-white shadow-lg shadow-orange-500/20 active:scale-95 transition-transform">
              Prepare documents with AI
            </button>
          </div>
        </div>

        {/* Closed Cases */}
        <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5 mt-2">Closed cases</div>
        <div className="p-4 bg-white rounded-[16px] flex items-center gap-3 opacity-75 shadow-sm border border-black/[0.03]">
          <div className="w-[38px] h-[38px] rounded-[11px] bg-[#ECFDF5] flex items-center justify-center shrink-0">
            <Check size={18} className="text-[#34C759]" strokeWidth={2.5} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-bold text-[#1C1C1E] tracking-tight">Labor Dispute — Settled</div>
            <div className="text-[11px] text-black/35 font-medium">Case #DXB-2023-0412 · Closed Nov 2023</div>
          </div>
          <Badge variant="success">Won</Badge>
        </div>
      </div>

      <TabBar {...props} />
    </div>
  );
};
