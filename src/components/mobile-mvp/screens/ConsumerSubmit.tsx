"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, CheckCircle2, ShieldCheck, CreditCard, ArrowRight, FileText } from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';

export default function ConsumerSubmit({ setScreen }: ScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full bg-brand-bg -mx-4 px-8 pt-4 pb-8"
    >
      <div className="flex items-center gap-4 mb-8">
         <button onClick={() => setScreen('services')} className="p-2 rounded-full hover:bg-white/50">
            <ChevronLeft size={24} />
         </button>
         <Badge variant="orange" className="h-6 tracking-widest px-4">Application Review</Badge>
      </div>

      <div className="mb-10">
         <h2 className="text-4xl font-black italic tracking-tighter leading-[0.9] uppercase mb-4">
            Submission <br />
            <span className="mizan-text-gradient">Ready.</span>
         </h2>
         <p className="text-xs font-bold text-gray-500 uppercase tracking-widest max-w-[200px]">
            AI matched your data with GDRFA requirements.
         </p>
      </div>

      <div className="space-y-4 mb-8">
         {[
            { icon: CheckCircle2, title: "AI Form Filling", sub: "100% complete", color: "brand-success" },
            { icon: ShieldCheck, title: "Document Verification", sub: "Passport & Emirates ID", color: "brand-success" },
            { icon: FileText, title: "Authority Protocol", sub: "Direct API Bridge Ready", color: "brand-orange" }
         ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
               <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 border border-${item.color === 'brand-success' ? 'brand-success/20' : 'brand-orange/20'}`}>
                  <item.icon size={18} className={`text-${item.color}`} />
               </div>
               <div>
                  <p className="text-sm font-black italic uppercase tracking-tighter leading-none mb-1">{item.title}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.sub}</p>
               </div>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-[2rem] p-6 space-y-4 border border-black/5 shadow-2xl relative overflow-hidden mb-auto">
         <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Applying For</span>
            <span className="text-[11px] font-black uppercase italic tracking-tight">Visa Renewal</span>
         </div>
         <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Authority</span>
            <span className="text-[11px] font-black uppercase italic tracking-tight">GDRFA Dubai</span>
         </div>
         <div className="flex justify-between items-center">
            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Mizan Fee</span>
            <span className="text-[11px] font-black uppercase italic tracking-tighter text-brand-orange">AED 70</span>
         </div>
         <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 blur-3xl" />
      </div>

      <div className="space-y-4 mt-8">
         <button className="w-full bg-brand-dark p-5 rounded-3xl flex items-center justify-between shadow-2xl hover:scale-[1.02] active:scale-95 transition-all text-white border-none group">
            <div className="text-left">
               <p className="text-md font-black italic uppercase italic leading-none mb-1">Submit Instantly</p>
               <p className="text-[10px] text-white/50 font-black uppercase tracking-widest leading-none">Apple Pay or Credit Card</p>
            </div>
            <div className="bg-brand-orange px-3 py-2 rounded-2xl flex items-center gap-2 group-hover:scale-105 transition-transform">
               <CreditCard size={16} />
               <p className="text-xs font-black">Pay Now</p>
            </div>
         </button>
         
         <p className="text-[9px] text-center font-black text-gray-400 uppercase tracking-[0.2em]">
            Secured by SSL • GDPR Compliant
         </p>
      </div>
    </motion.div>
  );
}
