"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gavel, 
  MoreVertical, 
  ArrowRight, 
  Plus, 
  UserCheck, 
  TrendingUp, 
  Zap, 
  Globe, 
  MessageSquare, 
  AlertCircle,
  FileText,
  Users,
  LayoutDashboard,
  ShieldCheck,
  Search
} from 'lucide-react';
import { ScreenProps, ScreenID } from '../types';
import { Card, Badge, ScreenHeader } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';
import { cn } from "@/lib/utils";

type FirmTab = 'leads' | 'clients' | 'tools';

export default function FirmDashboard({ setScreen }: ScreenProps) {
  const [activeTab, setActiveTab] = useState<FirmTab>('leads');
  const navigateTo = (screen: string) => setScreen(screen as ScreenID);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="flex flex-col h-full bg-brand-bg -mx-1"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-1 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-dark rounded-xl flex items-center justify-center text-white shadow-2xl rotate-3">
            <Gavel size={20} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-black leading-none mb-1">OS for Law</p>
            <p className="text-sm font-black italic uppercase tracking-tight leading-none">{MOCK_DATA.lawyer.firm}</p>
          </div>
        </div>
        <div className="flex gap-2">
            <button className="w-9 h-9 border border-black/5 bg-white rounded-xl flex items-center justify-center text-gray-400">
               <AlertCircle size={18} />
            </button>
            <div className="w-9 h-9 rounded-full border-2 border-brand-orange p-0.5">
                <img src={MOCK_DATA.lawyer.avatar} className="w-full h-full rounded-full bg-white" alt="lawyer" />
            </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-6 right-6 z-50">
        <button className="w-14 h-14 bg-brand-dark text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
          <Plus size={28} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 pr-1">
        <AnimatePresence mode="wait">
          {activeTab === 'leads' && (
            <motion.div
              key="leads"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Hero Stats */}
              <div className="bg-brand-dark text-white p-6 rounded-[2.5rem] relative overflow-hidden shadow-2xl transition-all hover:scale-[1.01] active:scale-[0.99] group">
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                      <Badge variant="orange" className="h-5">VERIFIED INTAKE</Badge>
                      <span className="w-1.5 h-1.5 bg-brand-success rounded-full animate-pulse" />
                  </div>
                  <p className="text-[10px] font-black opacity-50 uppercase tracking-widest mb-2 leading-none">Qualified Leads Today</p>
                  <div className="flex items-end gap-3">
                    <h2 className="text-6xl font-black italic tracking-tighter leading-none">127</h2>
                    <div className="bg-brand-success/20 text-brand-success px-2 py-1 rounded-lg text-[11px] font-black mb-1 flex items-center gap-1">
                      <TrendingUp size={12} />
                      +24%
                    </div>
                  </div>
                  <button className="mt-8 flex items-center gap-2 text-brand-orange font-black text-[11px] uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                    Review Priority Queue
                    <ArrowRight size={14} className="group-hover:translate-x-1" />
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/10 blur-[80px] -mr-20 -mt-20 group-hover:bg-brand-orange/20 transition-all" />
              </div>

              {/* Grid Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-black/5 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                      <TrendingUp size={14} className="text-brand-success" />
                      <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none">Revenue</p>
                  </div>
                  <p className="text-2xl font-black italic tracking-tighter leading-none">AED 84k</p>
                  <div className="absolute bottom-0 right-0 w-12 h-1 bg-brand-success/20" />
                </div>
                <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-black/5 relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck size={14} className="text-brand-orange" />
                      <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest leading-none">Reputation</p>
                  </div>
                  <p className="text-2xl font-black italic tracking-tighter leading-none">98.<span className="text-lg">4</span>%</p>
                  <div className="absolute bottom-0 right-0 w-12 h-1 bg-brand-orange/20" />
                </div>
              </div>

              {/* Leads List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Incoming Opportunities</h3>
                  <button className="text-[10px] font-black text-brand-orange uppercase">Manage Hub</button>
                </div>
                
                <div className="space-y-2">
                    {MOCK_DATA.leads.map((lead, i) => (
                        <Card 
                          key={i} 
                          className="flex items-center gap-4 py-4 px-5 border-none shadow-sm rounded-3xl bg-white group hover:bg-brand-dark hover:text-white transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-brand-bg flex items-center justify-center text-[10px] font-black uppercase italic group-hover:bg-white group-hover:text-brand-dark transition-colors">
                                {lead.initials}
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="flex items-center justify-between mb-1">
                                    <p className="text-[13px] font-black tracking-tight leading-none truncate uppercase italic">{lead.name}</p>
                                    <span className="text-[10px] font-black text-brand-orange italic group-hover:text-white">AED {lead.fee}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Badge variant={lead.id === 1 ? 'purple' : 'default'} className="h-4 p-0 px-2 group-hover:bg-white/10 group-hover:text-white transition-colors">{lead.category}</Badge>
                                    <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest italic">{lead.time}</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tools' && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">AI Power Tools</h3>
              
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: FileText, title: "Document Analyzer", desc: "Scan contracts for risks", color: "orange" },
                  { icon: MessageSquare, title: "Consultation Summary", desc: "Transcribe & brief audio", color: "purple" },
                  { icon: Users, title: "Engagement AI", desc: "Auto-draft follow ups", color: "dark" },
                  { icon: Globe, title: "Gov Portal API", desc: "One-click submissions", color: "orange" }
                ].map((tool, i) => (
                  <Card key={i} className="flex items-center gap-4 p-5 hover:border-brand-orange transition-all">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center text-white rotate-3",
                      tool.color === 'orange' ? 'bg-brand-orange shadow-lg shadow-brand-orange/20' : 
                      tool.color === 'purple' ? 'bg-brand-purple shadow-lg shadow-brand-purple/20' : 'bg-brand-dark'
                    )}>
                      <tool.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-black uppercase italic leading-none mb-1">{tool.title}</p>
                      <p className="text-xs text-gray-400 font-bold">{tool.desc}</p>
                    </div>
                    <ArrowRight size={16} className="text-gray-300" />
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Hub Navigation */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-xl border border-white p-2 rounded-3xl shadow-2xl flex gap-1 z-40">
        <button 
          onClick={() => setActiveTab('leads')}
          className={cn(
            "flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all",
            activeTab === 'leads' ? "bg-brand-orange text-white shadow-xl italic font-black" : "text-gray-400"
          )}
        >
          <LayoutDashboard size={20} />
          <span className="text-[9px] uppercase tracking-tighter">Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab('clients')}
          className={cn(
            "flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all",
            activeTab === 'clients' ? "bg-brand-orange text-white shadow-xl italic font-black" : "text-gray-400"
          )}
        >
          <Users size={20} />
          <span className="text-[9px] uppercase tracking-tighter">Clients</span>
        </button>
        <button 
          onClick={() => setActiveTab('tools')}
          className={cn(
            "flex-1 py-3 px-2 rounded-2xl flex flex-col items-center gap-1 transition-all",
            activeTab === 'tools' ? "bg-brand-orange text-white shadow-xl italic font-black" : "text-gray-400"
          )}
        >
          <Zap size={20} />
          <span className="text-[9px] uppercase tracking-tighter">AI Tools</span>
        </button>
      </div>
    </motion.div>
  );
}
