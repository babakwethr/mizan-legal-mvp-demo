"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ShieldAlert, 
  Search, 
  MessageSquare, 
  FileText, 
  Briefcase, 
  MoreHorizontal,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Phone
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge } from '../Shared';

export default function ScamCheckerScreen({ setScreen }: ScreenProps) {
  const [view, setView] = useState<'input' | 'result'>('input');
  const [activeTab, setActiveTab] = useState('Message');
  
  const results = {
    risk: 'high' as 'high' | 'safe',
    flags: [
      {
        num: 1,
        title: 'Upfront visa fee request',
        desc: 'Legitimate employers never charge for UAE visa processing. This is illegal under UAE Labor Law Article 17. The employer must pay all visa costs.'
      },
      {
        num: 2,
        title: 'Government company impersonation',
        desc: 'Dubai Petroleum is a government-owned entity. They recruit only through official channels — never via WhatsApp or informal messages.'
      },
      {
        num: 3,
        title: 'Unsolicited job offer',
        desc: 'You did not apply for this role. Receiving an unexpected job offer asking for payment is a classic UAE employment scam pattern.'
      }
    ]
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full bg-brand-bg pt-2 pb-24"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={() => view === 'result' ? setView('input') : setScreen('home')}
          className="w-10 h-10 flex items-center justify-center bg-white rounded-full border border-gray-100 shadow-sm"
        >
          <ChevronLeft size={20} className="text-gray-400" />
        </button>
        <div>
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">Scam</p>
          <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">
            {view === 'input' ? 'Checker' : 'Result'} <span className="mizan-text-gradient">›</span>
          </h2>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'input' ? (
          <motion.div 
            key="input"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col gap-6"
          >
            {/* Tabs */}
            <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100">
              {['Message', 'Contract', 'Job Offer', 'Other'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all",
                    activeTab === tab ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/20" : "text-gray-400"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Paste Zone */}
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex flex-col gap-4">
               <div>
                  <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-2">Paste Content Below</p>
                  <textarea 
                    className="w-full h-32 bg-gray-50 rounded-2xl p-4 text-xs font-bold text-gray-900 placeholder:text-gray-300 outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all resize-none border border-gray-100"
                    placeholder="Paste any message, job offer, contract clause, or WhatsApp text here..."
                  />
               </div>
               <p className="text-[10px] font-bold text-gray-400 leading-relaxed italic">
                 Supports Arabic, English, Hindi, Urdu and all 8 app languages.
               </p>
            </div>

            {/* Check Button */}
            <button 
              onClick={() => setView('result')}
              className="bg-brand-orange text-white py-5 rounded-[2rem] font-black italic uppercase tracking-widest shadow-2xl shadow-brand-orange/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Check for Scams
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                 <Search size={16} />
              </div>
            </button>

            {/* Examples */}
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Common UAE Scams We Detect</h3>
              <div className="space-y-3">
                {[
                  { title: 'Job offers asking for upfront "visa fees"', risk: 'high' },
                  { title: 'Fake rental ads requesting deposits', risk: 'high' },
                  { title: 'Contracts with illegal penalty clauses', risk: 'medium' },
                  { title: 'Fake government payment requests', risk: 'growing' }
                ].map((scam, i) => (
                  <Card key={i} className="flex items-center gap-4 p-4 border-none shadow-none bg-white rounded-3xl">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      scam.risk === 'high' ? 'bg-brand-danger' : scam.risk === 'medium' ? 'bg-brand-orange' : 'bg-brand-purple'
                    )} />
                    <p className="text-xs font-bold text-gray-700 flex-1">{scam.title}</p>
                    <Badge variant={scam.risk === 'high' ? 'danger' : 'orange'} className="h-4 p-0 px-2 opacity-50 uppercase text-[8px] font-black">{scam.risk}</Badge>
                  </Card>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            {/* Verdict Card */}
            <div className={cn(
               "rounded-[2.5rem] p-8 text-center text-white relative overflow-hidden shadow-2xl",
               results.risk === 'high' ? "bg-gradient-to-br from-brand-danger to-brand-danger-dark" : "bg-gradient-to-br from-brand-success to-brand-success-dark"
            )}>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20">
                <ShieldAlert size={32} />
              </div>
              <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-2">High Risk — Likely Scam</h3>
              <p className="text-sm font-bold text-white/70">3 red flags detected · Do not respond or pay</p>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl -mr-16 -mt-16" />
            </div>

            {/* Input Preview */}
            <Card className="p-5 border-none shadow-sm bg-white rounded-3xl">
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-3">Text You Checked</p>
              <p className="text-xs font-bold text-gray-600 leading-relaxed italic">
                "Congratulations! You have been selected for a Senior Engineer position at Dubai Petroleum. We require AED 1,500 for your UAE visa processing fee..."
              </p>
            </Card>

            {/* Red Flags */}
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-50">
               <div className="bg-brand-danger/10 p-4 border-b border-brand-danger/5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-brand-danger flex items-center justify-center text-white">
                      <AlertTriangle size={18} />
                  </div>
                  <h4 className="text-xs font-black italic uppercase tracking-tight text-brand-danger">3 Critical Red Flags</h4>
               </div>
               <div className="p-6 space-y-8">
                  {results.flags.map((flag, i) => (
                    <div key={i} className="flex gap-4">
                       <div className="w-7 h-7 rounded-full bg-brand-danger flex items-center justify-center text-white text-[10px] font-black shrink-0 mt-0.5 shadow-lg shadow-brand-danger/20">
                          {flag.num}
                       </div>
                       <div className="flex-1">
                          <p className="text-xs font-black italic uppercase tracking-tight text-brand-danger leading-tight mb-1">{flag.title}</p>
                          <p className="text-[11px] font-bold text-gray-600 leading-relaxed">{flag.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Report Banner */}
            <div className="bg-brand-danger/5 border-2 border-brand-danger/10 rounded-[2rem] p-4 flex items-center gap-4">
               <div className="w-10 h-10 bg-brand-danger/10 rounded-2xl flex items-center justify-center text-brand-danger">
                  <ShieldAlert size={20} />
               </div>
               <div className="flex-1">
                  <p className="text-[10px] font-bold text-brand-danger/70 leading-relaxed">
                    Report this to UAE Cybercrime Unit at <span className="font-black">eCrime.ae</span> or call <span className="font-black">999</span>.
                  </p>
               </div>
               <button className="bg-brand-danger text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight shadow-lg shadow-brand-danger/20">
                  Report
               </button>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => setScreen('chat')}
                className="bg-brand-orange text-white py-4 rounded-2xl font-black italic uppercase tracking-tighter text-xs shadow-xl shadow-brand-orange/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Ask AI Assistant <ArrowRight size={14} />
              </button>
              <button 
                onClick={() => setView('input')}
                className="bg-white border-2 border-gray-100 py-4 rounded-2xl font-black italic uppercase tracking-tighter text-xs text-gray-900 active:scale-[0.98] transition-all"
              >
                Check Another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
