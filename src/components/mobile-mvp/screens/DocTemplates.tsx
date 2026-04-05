"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Download, 
  Zap, 
  ChevronRight, 
  Eye, 
  Globe, 
  CheckCircle2, 
  ShieldCheck,
  Plus,
  Scale
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, ScreenHeader } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';

export default function DocTemplates({ setScreen }: ScreenProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  
  const templates = [
    { title: "Standard Tenancy Contract", category: "Property", tag: "RERA Unified", popular: true },
    { title: "Power of Attorney (General)", category: "Legal", tag: "DIFC / Dubai Courts", popular: false },
    { title: "Employment Offer Letter", category: "Labor", tag: "MOHRE Compliant", popular: true },
    { title: "Non-Disclosure Agreement", category: "Business", tag: "Bilingual", popular: false },
    { title: "Sale and Purchase Agreement", category: "Property", tag: "DLD Verified", popular: true }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-brand-bg -mx-4"
    >
      <ScreenHeader 
        title="Doc Center" 
        sub="Instant Legal Templates"
        onBack={() => setScreen('home')}
      />

      <div className="px-5 pb-20">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search templates (e.g. Sales Agreement)..."
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 text-sm font-medium border border-gray-100 shadow-sm outline-none focus:border-brand-orange transition-all"
          />
        </div>

        {/* AI Promo Card */}
        <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-3xl p-6 mb-8 flex justify-between items-center group cursor-pointer hover:bg-brand-orange/10 transition-all">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={18} className="text-brand-orange fill-brand-orange" />
              <span className="text-[10px] font-black uppercase text-brand-orange tracking-widest italic">Mizan AI Feature</span>
            </div>
            <h3 className="text-xl font-black italic uppercase tracking-tighter leading-tight mb-2">Auto-fill with<br />your Profile</h3>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Syncs your ID, Visa & Contract Data</p>
          </div>
          <div className="w-12 h-12 bg-brand-orange text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-orange/30 group-hover:scale-110 transition-transform">
             <Plus size={24} />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-3 mb-8">
           {['Property', 'Business', 'Labor', 'Personal'].map((cat, i) => (
             <div key={i} className="bg-white rounded-2xl p-4 border border-gray-50 flex items-center gap-3 active:scale-95 transition-all cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-brand-bg flex items-center justify-center text-brand-dark">
                    <FileText size={16} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-tight italic">{cat}</span>
             </div>
           ))}
        </div>

        {/* Templates List */}
        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 px-1">Verified Templates</h4>
        <div className="space-y-3">
          {templates.map((tpl, i) => (
            <Card key={i} className="p-4 flex items-center gap-4 group" onClick={() => setSelectedTemplate(tpl)}>
               <div className="w-12 h-12 bg-brand-bg rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-all">
                  <FileText size={24} />
               </div>
               <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-black tracking-tight italic">{tpl.title}</p>
                    {tpl.popular && <Badge variant="orange" className="h-4 p-0 px-2">Popular</Badge>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-gray-300 uppercase">{tpl.category}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="text-[9px] font-black text-brand-purple/60 uppercase italic tracking-tighter">{tpl.tag}</span>
                  </div>
               </div>
               <ChevronRight size={16} className="text-gray-300" />
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Preview Overlay (Simulated) */}
      {selectedTemplate && (
        <motion.div 
          initial={{ y: 600 }}
          animate={{ y: 0 }}
          className="fixed inset-0 z-[60] flex items-end justify-center px-4 pb-4"
        >
          <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm" onClick={() => setSelectedTemplate(null)} />
          <div className="bg-white w-full rounded-[3rem] p-8 max-h-[85vh] overflow-y-auto relative z-10 shadow-2xl no-scrollbar">
             <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6" />
             
             <div className="flex justify-between items-start mb-8">
                <div>
                   <h3 className="text-2xl font-black italic uppercase tracking-tighter leading-tight">{selectedTemplate.title}</h3>
                   <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Bilingual (English / Arabic)</p>
                </div>
                <button 
                  onClick={() => setSelectedTemplate(null)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400"
                >
                   <Plus style={{ transform: 'rotate(45deg)' }} size={24} />
                </button>
             </div>

             <div className="border-2 border-gray-50 rounded-3xl p-6 bg-brand-bg relative mb-8 overflow-hidden">
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-gray-100 flex items-center gap-1.5 shadow-sm">
                    <Eye size={12} className="text-brand-orange" />
                    <span className="text-[10px] font-black uppercase tracking-tight italic">Live Preview</span>
                </div>
                <div className="space-y-4 opacity-40">
                   <div className="h-4 bg-gray-200 rounded w-3/4" />
                   <div className="h-4 bg-gray-200 rounded w-full" />
                   <div className="h-4 bg-gray-200 rounded w-1/2" />
                   <div className="h-24 bg-gray-100 rounded-2xl w-full" />
                   <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
                <div className="mt-6 flex flex-col items-center">
                    <Scale size={32} className="text-brand-orange mb-4 opacity-50" />
                    <p className="text-[11px] font-black uppercase italic text-gray-400">Section 4: Legal Jurisdiction</p>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4 mb-8">
                <button className="flex items-center justify-center gap-2 py-4 bg-brand-bg border border-gray-100 rounded-2xl group transition-all hover:bg-white hover:border-brand-orange active:scale-95">
                    <Globe size={18} className="text-brand-dark group-hover:text-brand-orange" />
                    <span className="text-xs font-black uppercase tracking-tight italic">Translate AR</span>
                </button>
                <div className="flex items-center justify-center gap-2 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <ShieldCheck size={18} className="text-emerald-500" />
                    <span className="text-xs font-black uppercase tracking-tight italic text-emerald-600">Verified</span>
                </div>
             </div>

             <div className="flex flex-col gap-3">
                <button className="w-full bg-brand-orange p-5 rounded-[2rem] flex items-center justify-between text-white shadow-xl shadow-brand-orange/20 hover:scale-[1.02] active:scale-95 transition-all">
                    <div className="flex items-center gap-3">
                        <Zap size={24} className="fill-white" />
                        <span className="text-sm font-black italic uppercase italic">One-Tap AI Auto-fill</span>
                    </div>
                    <CheckCircle2 size={24} />
                </button>
                <button className="w-full bg-brand-dark p-5 rounded-[2rem] flex items-center justify-between text-white hover:bg-black transition-all">
                    <div className="flex items-center gap-3">
                        <Download size={24} />
                        <span className="text-sm font-black italic uppercase italic">Download Package</span>
                    </div>
                    <Badge variant="blue" className="bg-white/10 italic text-white border-white/20">PDF + DOCX</Badge>
                </button>
             </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
