"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Globe, FileText, Calendar, Plus, MessageSquare, ShieldAlert, ArrowRight, User } from 'lucide-react';
import { ScreenProps, ScreenID } from '../types';
import { Card, Badge } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';

export default function ConsumerHome({ setScreen }: ScreenProps) {
  const navigateTo = (screen: ScreenID) => setScreen(screen);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-brand-bg pt-2"
    >
      {/* Dynamic Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full border-2 border-brand-orange p-0.5">
             <img src={MOCK_DATA.user.avatar} className="w-full h-full rounded-full bg-white shadow-sm" alt="avatar" />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-widest leading-none mb-1">Mizan</p>
            <p className="text-sm font-black tracking-tight leading-none italic uppercase">{MOCK_DATA.user.name}</p>
          </div>
        </div>
        <div className="flex gap-2">
            <button className="bg-white p-2.5 rounded-2xl shadow-sm border border-white hover:border-brand-orange transition-all">
                <Globe size={18} className="text-brand-orange" />
            </button>
            <button className="bg-brand-dark p-2.5 rounded-2xl shadow-xl border border-brand-dark hover:scale-105 transition-all text-white">
                <Plus size={18} />
            </button>
        </div>
      </div>

      {/* Hero Action Card */}
      <div className="mb-8">
        <h2 className="text-[40px] font-black leading-[0.9] uppercase italic tracking-tighter mb-4">
          How can we <br />
          <span className="mizan-text-gradient">Protect You?</span>
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-1 px-1">
          <Card 
            onClick={() => navigateTo('chat')}
            className="flex flex-col justify-between h-32 min-w-[140px] border-l-4 border-l-brand-orange shadow-lg bg-white/80 backdrop-blur-sm"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-900">Legal Chat</span>
              <div className="bg-brand-danger rounded-full px-1.5 py-0.5 flex items-center justify-center text-[10px] text-white font-black">AI</div>
            </div>
            <p className="text-xs font-bold text-brand-orange leading-tight italic">Instant UAE law <br />assistance ›</p>
          </Card>
          <Card 
            onClick={() => navigateTo('explainer')}
            className="flex flex-col justify-between h-32 min-w-[140px] border-l-4 border-l-brand-purple shadow-lg bg-white/80 backdrop-blur-sm"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-900">OCR Scan</span>
              <FileText size={14} className="text-brand-purple" />
            </div>
            <p className="text-xs font-bold text-brand-purple leading-tight italic">Upload contract <br />red flags ›</p>
          </Card>
          <Card 
            onClick={() => navigateTo('scam-checker')}
            className="flex flex-col justify-between h-32 min-w-[140px] border-l-4 border-l-brand-danger shadow-lg bg-white/80 backdrop-blur-sm"
          >
            <div className="flex justify-between items-start">
              <span className="text-[11px] font-black uppercase tracking-wider text-gray-900">Scam Check</span>
              <ShieldAlert size={14} className="text-brand-danger" />
            </div>
            <p className="text-xs font-bold text-brand-danger leading-tight italic">Verify legal <br />offers ›</p>
          </Card>
        </div>
      </div>

      {/* Main Status Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card onClick={() => navigateTo('deadlines')} className="flex flex-col gap-3 p-5 overflow-hidden relative">
            <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-brand-orange">
                <Calendar size={18} />
            </div>
            <div>
                <p className="text-sm font-black italic uppercase leading-none mb-1">Visa Expiring</p>
                <div className="flex items-center gap-1.5">
                    <span className="text-2xl font-black text-brand-orange italic tracking-tighter">23</span>
                    <span className="text-[10px] font-black text-gray-300 uppercase leading-none">Days <br />Left</span>
                </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-brand-orange/5 rounded-full blur-xl" />
        </Card>
        
        <Card onClick={() => navigateTo('case-detail')} className="flex flex-col gap-3 p-5 overflow-hidden relative bg-brand-dark text-white border-none shadow-2xl">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-brand-orange">
                <Scale size={18} />
            </div>
            <div>
                <p className="text-sm font-black italic uppercase leading-none mb-1">Court Case</p>
                <p className="text-[20px] font-black text-white italic tracking-tighter leading-none mb-1">Active</p>
                <Badge variant="orange" className="h-4 p-0 px-2">Action Need</Badge>
            </div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl" />
        </Card>
      </div>

      {/* Explore Section */}
       <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Essential Tools</h3>
            <button onClick={() => navigateTo('services')} className="text-[10px] font-black text-brand-orange uppercase tracking-wider flex items-center gap-1">View All <ArrowRight size={10} /></button>
        </div>
        <div className="space-y-3">
            {[
                { id: 'golden-visa', icon: Globe, title: 'Golden Visa Bridge', desc: 'Eligibility & Application Flow', badge: 'Elite' },
                { id: 'community', icon: MessageSquare, title: 'Legal QA Community', desc: 'Ask verified UAE lawyers', badge: 'Active' }
            ].map((tool) => (
                <Card 
                  key={tool.id} 
                  onClick={() => navigateTo(tool.id as ScreenID)}
                  className="flex items-center gap-4 p-4 border-none shadow-none bg-white rounded-3xl"
                >
                    <div className="w-12 h-12 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-dark">
                        <tool.icon size={22} />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-black italic uppercase tracking-tighter leading-none mb-1">{tool.title}</p>
                            <Badge variant={tool.badge === 'Elite' ? 'purple' : 'info'}>{tool.badge}</Badge>
                        </div>
                        <p className="text-[10px] font-bold text-gray-400 leading-none">{tool.desc}</p>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </motion.div>
  );
}
