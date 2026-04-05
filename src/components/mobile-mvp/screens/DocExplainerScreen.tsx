"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Upload, 
  Camera, 
  FileText, 
  Database,
  ArrowRight,
  Info,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge } from '../Shared';

export default function DocExplainerScreen({ setScreen }: ScreenProps) {
  const [view, setView] = useState<'upload' | 'result'>('upload');
  
  const results = {
    docName: 'Tenancy Contract.pdf',
    meta: 'Uploaded just now · 4 pages · Arabic',
    sections: [
      {
        icon: Database,
        iconBg: '#EEF2FF',
        iconColor: '#1A56DB',
        title: 'What is this document?',
        rows: [
          { key: 'Type', val: 'Residential Tenancy Contract' },
          { key: 'Tenant', val: 'Sarah Al-Mansouri' },
          { key: 'Landlord', val: 'Marina Properties LLC' },
          { key: 'Rent', val: 'AED 85,000 per year · 4 cheques' },
          { key: 'Period', val: 'Jul 24, 2024 — Jul 23, 2025' }
        ]
      },
      {
        icon: ShieldCheck,
        iconBg: '#ECFDF5',
        iconColor: '#059669',
        title: 'Your rights under this contract',
        rows: [
          { key: '✓', val: 'Landlord must give 12 months written notice before eviction' },
          { key: '✓', val: 'Rent increase is limited by RERA index — cannot exceed allowed %' },
          { key: '✓', val: 'Landlord is responsible for major maintenance and structural repairs' }
        ]
      }
    ],
    flags: [
      {
        num: 1,
        title: 'Clause 8 — Repairs above AED 500',
        desc: 'Tenant pays all repairs over AED 500. This may conflict with RERA rules — landlord should cover structural and major maintenance.'
      },
      {
        num: 2,
        title: 'Clause 14 — Early exit penalty',
        desc: '2-month rent penalty for leaving early with no legal exceptions. UAE law limits penalties to 1 month. This clause may not be enforceable.'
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
          onClick={() => view === 'result' ? setView('upload') : setScreen('home')}
          className="w-10 h-10 flex items-center justify-center bg-white rounded-full border border-gray-100 shadow-sm"
        >
          <ChevronLeft size={20} className="text-gray-400" />
        </button>
        <div>
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest leading-none mb-1">Document</p>
          <h2 className="text-xl font-black italic tracking-tighter uppercase leading-none">
            {view === 'upload' ? 'Explainer' : 'Explained'} <span className="mizan-text-gradient">›</span>
          </h2>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'upload' ? (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col gap-6"
          >
            {/* Upload Zone */}
            <div 
              onClick={() => setView('result')}
              className="bg-white rounded-[2rem] border-2 border-dashed border-brand-orange/20 p-8 flex flex-col items-center text-center gap-4 cursor-pointer hover:border-brand-orange/40 transition-all"
            >
              <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange shadow-lg shadow-brand-orange/10">
                <Camera size={32} />
              </div>
              <div>
                <h3 className="text-lg font-black italic uppercase tracking-tight">Upload Document</h3>
                <p className="text-xs font-bold text-gray-400 mt-1 leading-relaxed">
                  Take a photo or upload a file. AI reads and explains everything in plain language.
                </p>
              </div>
              <button className="bg-brand-orange text-white px-8 py-3 rounded-2xl font-black italic uppercase tracking-tighter shadow-xl shadow-brand-orange/20">
                Choose File
              </button>
              <div className="flex gap-2">
                {['PDF', 'JPG', 'PNG', 'DOCX'].map(f => (
                  <span key={f} className="bg-brand-bg px-2 py-1 rounded-lg text-[10px] font-black text-gray-400 border border-gray-100">{f}</span>
                ))}
              </div>
            </div>

            {/* Vault Option */}
            <div className="flex items-center gap-3">
              <div className="h-[1px] flex-1 bg-gray-100" />
              <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">or choose from vault</span>
              <div className="h-[1px] flex-1 bg-gray-100" />
            </div>

            <Card className="flex items-center gap-4 p-4 border-none shadow-none bg-white rounded-3xl">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                <Database size={22} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-black italic uppercase tracking-tighter leading-none mb-1">Pick from Vault</p>
                <p className="text-[10px] font-bold text-gray-400 leading-none">7 documents saved safely</p>
              </div>
              <ArrowRight size={18} className="text-gray-200" />
            </Card>

            {/* Recents */}
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Recently Explained</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: 'Visa Copy', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { name: 'Labor Contract', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' }
                ].map((doc, i) => (
                  <Card key={i} className="flex flex-col items-center gap-2 p-4 text-center">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", doc.bg)}>
                      <doc.icon size={20} className={doc.color} />
                    </div>
                    <p className="text-[11px] font-black uppercase italic tracking-tighter leading-tight">{doc.name}</p>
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
            className="flex flex-col gap-4"
          >
            {/* Status Card */}
            <div className="bg-brand-dark text-white rounded-[2rem] p-6 relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-black italic uppercase tracking-tight leading-none mb-2">{results.docName}</h3>
                    <p className="text-xs font-bold text-white/50">{results.meta}</p>
                  </div>
                  <Badge variant="orange" className="font-black italic px-3 py-1">Analyzed</Badge>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 blur-3xl -mr-16 -mt-16" />
            </div>

            {/* Explanation Sections */}
            {results.sections.map((sec, i) => (
              <Card key={i} className="p-0 overflow-hidden border-none shadow-sm bg-white rounded-3xl">
                <div className="flex items-center gap-3 p-4 border-b border-gray-50 bg-gray-50/30">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: sec.iconBg }}>
                    <sec.icon size={18} style={{ color: sec.iconColor }} />
                  </div>
                  <h4 className="text-xs font-black italic uppercase tracking-tight">{sec.title}</h4>
                </div>
                <div className="p-5 space-y-4">
                  {sec.rows.map((row, j) => (
                    <div key={j} className="flex justify-between gap-4">
                      <span className="text-[10px] font-black text-gray-300 uppercase shrink-0">{row.key}</span>
                      <span className="text-[11px] font-bold text-gray-900 text-right">{row.val}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}

            {/* Red Flags */}
            <div className="bg-brand-danger/5 border-2 border-brand-danger/10 rounded-[2rem] overflow-hidden">
              <div className="flex items-center gap-3 p-4 border-b border-brand-danger/10 bg-brand-danger/5">
                <div className="w-8 h-8 rounded-xl bg-brand-danger/10 flex items-center justify-center text-brand-danger">
                  <AlertTriangle size={18} />
                </div>
                <h4 className="text-xs font-black italic uppercase tracking-tight text-brand-danger">{results.flags.length} Red Flags Found</h4>
              </div>
              <div className="p-5 space-y-6">
                {results.flags.map((flag, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-brand-danger flex items-center justify-center text-white text-[10px] font-black shrink-0 mt-0.5 shadow-lg shadow-brand-danger/20">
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

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={() => setScreen('chat')}
                className="bg-brand-orange text-white py-4 rounded-2xl font-black italic uppercase tracking-tighter text-xs shadow-xl shadow-brand-orange/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                Ask AI about this <ArrowRight size={14} />
              </button>
              <button 
                onClick={() => setScreen('matching')}
                className="bg-white border-2 border-gray-100 py-4 rounded-2xl font-black italic uppercase tracking-tighter text-xs text-gray-900 active:scale-[0.98] transition-all"
              >
                Find a Lawyer
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
