"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight,
  Share2, 
  Download, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  ShieldCheck,
  Scale,
  History,
  Info
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, ScreenHeader } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';

export default function CasePassport({ setScreen }: ScreenProps) {
  const timelineSteps = [
    { label: "Complaint Filed", date: "Jan 12, 2024", status: "completed", id: "DXB-101" },
    { label: "Authority Review", date: "Jan 18, 2024", status: "completed", id: "MOHRE-34" },
    { label: "Mediation Meeting", date: "Feb 05, 2024", status: "completed", id: "DLD-99" },
    { label: "Court Submission", date: "Feb 22, 2024", status: "active", id: "COURT-XT" },
    { label: "Pending Verdict", date: "Est. Mar 15, 2024", status: "pending", id: "WAIT-02" }
  ];

  const submissionLogs = [
    { authority: "Dubai Courts", service: "Labor Case Filing", tag: "SUB-1847", date: "Feb 22, 2024", status: "Success" },
    { authority: "MOHRE", service: "Settlement Letter", tag: "MOHRE-472", date: "Feb 08, 2024", status: "Verified" },
    { authority: "GDRFA Dubai", service: "Visa Status Check", tag: "GDRFA-OK", date: "Jan 20, 2024", status: "Verified" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-brand-bg -mx-4"
    >
      <ScreenHeader 
        title="Case Passport" 
        sub="Unified Legal Record"
        onBack={() => setScreen('home')}
        rightContent={<button className="p-2 bg-white rounded-full"><Share2 size={18} className="text-brand-orange" /></button>}
      />

      <div className="px-5 pb-20">
        {/* Passport Card */}
        <div className="bg-brand-dark text-white rounded-[2.5rem] p-6 relative overflow-hidden mb-8 shadow-2xl">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-brand-orange/10 blur-3xl -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-purple/10 blur-3xl -ml-12 -mb-12" />
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={24} className="text-brand-orange" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 leading-none mb-1">Passport ID</p>
                  <p className="text-sm font-black italic uppercase tracking-tighter">UAE-MIZAN-2024</p>
                </div>
              </div>
              <Badge variant="blue" className="bg-white/10 border-white/20 text-white italic">Verified Resident</Badge>
            </div>

            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 rounded-full border-2 border-brand-orange p-1 flex-shrink-0">
                <img src={MOCK_DATA.user.avatar} className="w-full h-full rounded-full bg-blue-100" />
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter leading-none mb-2">{MOCK_DATA.user.name}</h3>
                <p className="text-[11px] font-bold opacity-70 leading-none">Citizenship: Global Resident</p>
                <div className="flex gap-4 mt-3">
                  <div>
                    <p className="text-[9px] font-black opacity-40 uppercase tracking-widest mb-1">Active Cases</p>
                    <p className="text-sm font-black italic">02</p>
                  </div>
                  <div className="w-[1px] h-6 bg-white/20" />
                  <div>
                    <p className="text-[9px] font-black opacity-40 uppercase tracking-widest mb-1">Success Rate</p>
                    <p className="text-sm font-black italic">100%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-8 p-1">
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Case Timeline</h4>
            <Badge variant="orange" className="h-4 p-0 px-2 italic">Case #DXB-1847</Badge>
          </div>

          <div className="space-y-0 pl-1 relative">
            <div className="absolute left-[13px] top-6 bottom-6 w-[2px] bg-gray-100" />
            
            {timelineSteps.map((step, i) => (
              <div key={i} className="flex gap-4 mb-6 relative">
                <div className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center z-10 shadow-sm border-2",
                  step.status === 'completed' ? "bg-brand-success border-brand-success text-white" :
                  step.status === 'active' ? "bg-white border-brand-orange text-brand-orange animate-pulse" :
                  "bg-white border-gray-100 text-gray-400"
                )}>
                  {step.status === 'completed' ? <CheckCircle2 size={16} /> : 
                   step.status === 'active' ? <Clock size={16} /> : 
                   <AlertCircle size={16} />}
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-start">
                    <p className={cn("text-[13px] font-black tracking-tight italic", 
                      step.status === 'pending' ? "text-gray-400" : "text-gray-900"
                    )}>{step.label}</p>
                    <p className="text-[10px] font-black text-gray-300 uppercase">{step.date}</p>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[9px] font-bold text-gray-400">Log ID:</span>
                    <span className="text-[9px] font-black text-brand-orange opacity-60 italic">{step.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submission Logs */}
        <div className="mb-8">
           <div className="flex justify-between items-center mb-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2">
                <History size={14} /> Gov. Submission Logs
              </h4>
              <button className="text-[10px] font-black text-brand-orange uppercase">Filter</button>
           </div>
           
           <div className="space-y-3">
              {submissionLogs.map((log, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm border border-gray-50 group hover:border-brand-orange transition-all cursor-pointer">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-all">
                        <Scale size={20} />
                    </div>
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-0.5">
                            <p className="text-xs font-black tracking-tight">{log.service}</p>
                            <span className="text-[9px] font-black text-brand-success uppercase tracking-widest">{log.status}</span>
                        </div>
                        <p className="text-[9px] font-medium text-gray-400 uppercase tracking-wide">{log.authority} · {log.tag}</p>
                    </div>
                </div>
              ))}
           </div>
        </div>

        {/* Action Center */}
        <div className="space-y-3 pt-4">
           <button className="w-full bg-brand-orange p-4 rounded-2xl flex items-center justify-between shadow-xl shadow-brand-orange/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white">
                    <Share2 size={20} />
                 </div>
                 <div className="text-left text-white">
                    <p className="text-sm font-black italic uppercase leading-none mb-1">Share with Lawyer</p>
                    <p className="text-[10px] opacity-70 font-bold uppercase tracking-tight">Full case history package</p>
                 </div>
              </div>
              <ChevronRight size={20} className="text-white" />
           </button>

           <button className="w-full bg-white border-2 border-gray-100 p-4 rounded-2xl flex items-center justify-between group hover:border-brand-dark transition-all">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-brand-dark transition-all">
                    <Download size={20} />
                 </div>
                 <div className="text-left">
                    <p className="text-sm font-black italic uppercase leading-none mb-1 group-hover:text-brand-dark transition-all">Download Passport PDF</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Official Mizan verification</p>
                 </div>
              </div>
              <Badge variant="blue" className="h-5">PDF</Badge>
           </button>
        </div>

        <div className="mt-8 flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
            <Info size={24} className="text-blue-500 shrink-0" />
            <p className="text-[10px] font-bold text-blue-600 leading-snug">All your submissions are encrypted and synced with the UAE Unified Governance Bridge. Only verified legal professionals can access your shared history.</p>
        </div>
      </div>
    </motion.div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
