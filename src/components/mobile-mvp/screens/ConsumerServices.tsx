"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, CreditCard, Home, Gavel, Users, Star, Briefcase, Zap, AlertTriangle, Shield, ChevronLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScreenProps, ScreenID } from '../types';
import { Card, Badge, ScreenHeader } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';
import { cn } from "@/lib/utils";

// Mapping icons to names
const IconMap: Record<string, any> = {
  FileText, Search, CreditCard, Home, Gavel, Users, Star, Briefcase, Zap, AlertTriangle, Shield
};

export default function ConsumerServices({ setScreen }: ScreenProps) {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const filtered = MOCK_DATA.services.filter(s => 
    (activeTab === 'All' || s.category.includes(activeTab)) &&
    (s.title.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="flex flex-col h-full -mx-4 overflow-hidden"
    >
      <div className="bg-brand-dark px-6 py-8 relative overflow-hidden flex-shrink-0">
        <div className="relative z-10">
          <button onClick={() => setScreen('home')} className="mb-4 text-white p-1 hover:bg-white/10 rounded-full">
             <ChevronLeft size={24} />
          </button>
          <span className="text-[10px] font-black text-brand-orange uppercase tracking-widest block mb-2">Government Integration</span>
          <h2 className="text-3xl font-black text-white italic tracking-tighter leading-tight uppercase">
            Browse 22+ <br />Services
          </h2>
          {/* Search Bar */}
          <div className="mt-6 bg-white/10 border border-white/20 rounded-2xl p-2 flex items-center gap-3">
             <Search size={18} className="text-white/40 ml-2" />
             <input 
               type="text" 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               placeholder="Search visa, housing, labor..." 
               className="bg-transparent text-xs text-white outline-none flex-1 font-bold"
             />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/20 blur-[80px] -mr-16 -mt-16" />
      </div>

      <div className="flex gap-2 px-6 py-4 overflow-x-auto no-scrollbar flex-shrink-0 bg-brand-bg backdrop-blur-md">
         {['All', 'GDRFA', 'DLD', 'MOHRE', 'Business'].map((cat) => (
           <button 
             key={cat}
             onClick={() => setActiveTab(cat)}
             className={cn(
               "px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-tight whitespace-nowrap transition-all",
               activeTab === cat ? "bg-brand-orange text-white shadow-lg" : "bg-white text-gray-400 border border-black/5"
             )}
           >
             {cat}
           </button>
         ))}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-4 no-scrollbar">
         {filtered.map((service, i) => {
           const Icon = IconMap[service.icon] || FileText;
           return (
             <Card 
               key={i} 
               onClick={() => setScreen('submit')} 
               className="flex items-center gap-4 py-4 border-none shadow-sm bg-white rounded-3xl"
             >
               <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-black/5 bg-gray-50">
                 <Icon size={24} className="text-brand-dark" strokeWidth={2.5} />
               </div>
               <div className="flex-1 overflow-hidden">
                 <p className="text-sm font-black tracking-tight leading-none mb-1 truncate">{service.title}</p>
                 <Badge variant="default" className="w-min h-4">{service.category}</Badge>
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black text-brand-orange italic">AED {service.fee}</p>
                  <div className="flex items-center gap-1 justify-end opacity-20">
                     <span className="w-1 h-1 rounded-full bg-black" />
                     <span className="w-1 h-1 rounded-full bg-black" />
                     <span className="w-1 h-1 rounded-full bg-brand-orange" />
                  </div>
               </div>
             </Card>
           );
         })}
      </div>
    </motion.div>
  );
}
