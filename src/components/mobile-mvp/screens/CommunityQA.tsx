"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MessageSquare, 
  ChevronRight, 
  ThumbsUp, 
  CheckCircle2, 
  Plus, 
  Filter,
  Users,
  Scale,
  BookOpen
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, ScreenHeader } from '../Shared';
import { MOCK_DATA } from '@/lib/mock';

export default function CommunityQA({ setScreen }: ScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    { label: "Active questions", value: "1,280", icon: MessageSquare, color: "text-brand-orange" },
    { label: "Solved by lawyers", value: "942", icon: CheckCircle2, color: "text-brand-success" },
    { label: "Legal citations", value: "4.5k+", icon: Scale, color: "text-brand-purple" }
  ];

  const questions = [
    {
      id: 1,
      author: "Sarah M.",
      time: "2h ago",
      text: "Can a landlord increase rent by 20% in Dubai if there's no RERA valuation yet?",
      tags: ["Real Estate", "RERA"],
      likes: 24,
      answers: 3,
      hasLawyerAnswer: true,
      legalRef: "Decree No. 43 of 2013"
    },
    {
      id: 2,
      author: "Ahmed K.",
      time: "5h ago",
      text: "My company hasn't paid my 3-month salary. Should I go to MOHRE or Dubai Courts directly?",
      tags: ["Labor Law", "MOHRE"],
      likes: 56,
      answers: 8,
      hasLawyerAnswer: true,
      legalRef: "Federal Law No. 33 of 2021"
    },
    {
      id: 3,
      author: "Elena R.",
      time: "1d ago",
      text: "Is the 5-year multi-entry tourist visa applicable for remote workers in the UAE?",
      tags: ["Visa", "Remote Work"],
      likes: 12,
      answers: 2,
      hasLawyerAnswer: false
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-brand-bg -mx-4"
    >
      <ScreenHeader 
        title="Community Q&A" 
        sub="Verified Legal Guidance"
        onBack={() => setScreen('home')}
      />

      <div className="px-5 pb-20">
        {/* Stats Row */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar mb-6 -mx-5 px-5">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 min-w-[140px] shadow-sm border border-gray-100">
              <stat.icon size={18} className={stat.color + " mb-2"} />
              <p className="text-lg font-black italic tracking-tighter leading-none">{stat.value}</p>
              <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text"
            placeholder="Search for legal topics..."
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 text-sm font-medium border border-gray-100 shadow-sm outline-none focus:border-brand-orange transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-orange">
            <Filter size={18} />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
          {["All", "Labor", "Real Estate", "Visa", "Criminal", "Family"].map((cat, i) => (
            <button 
              key={i}
              className={`px-5 py-1.5 rounded-full text-[11px] font-black uppercase tracking-tight whitespace-nowrap transition-all ${
                i === 0 ? "bg-brand-dark text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Trending Now</h4>
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-brand-success rounded-full" />
              <span className="text-[10px] font-black text-brand-success uppercase">124 Lawyers Online</span>
            </div>
          </div>

          {questions.map((q) => (
            <Card key={q.id} className="p-5 border-none shadow-sm relative overflow-hidden" onClick={() => {}}>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black">
                    {q.author.split(' ')[0][0]}
                  </div>
                  <div>
                    <p className="text-[11px] font-black text-gray-900 leading-none">{q.author}</p>
                    <p className="text-[9px] text-gray-400 font-medium leading-none mt-0.5">{q.time}</p>
                  </div>
                </div>
                {q.hasLawyerAnswer && (
                  <div className="flex items-center gap-1 bg-brand-success/10 text-brand-success px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={10} />
                    <span className="text-[9px] font-black uppercase tracking-tighter">Lawyer Answered</span>
                  </div>
                )}
              </div>

              <p className="text-sm font-bold text-gray-900 leading-snug mb-4 italic">
                "{q.text}"
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {q.tags.map((tag, i) => (
                  <Badge key={i} variant="orange" className="h-5 px-2">{tag}</Badge>
                ))}
                {q.legalRef && (
                    <div className="flex items-center gap-1 bg-brand-purple/10 text-brand-purple px-2 py-0.5 rounded-full border border-brand-purple/20">
                        <Scale size={10} />
                        <span className="text-[9px] font-black uppercase tracking-tighter">{q.legalRef}</span>
                    </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-1">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 text-gray-400 hover:text-brand-orange transition-colors">
                    <ThumbsUp size={14} />
                    <span className="text-[11px] font-black">{q.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-gray-400 hover:text-brand-orange transition-colors">
                    <MessageSquare size={14} />
                    <span className="text-[11px] font-black">{q.answers}</span>
                  </button>
                </div>
                <button className="text-[10px] font-black text-brand-orange uppercase tracking-wider flex items-center gap-1 italic">
                  Read Full Answer <ChevronRight size={12} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-28 right-8 bg-brand-orange text-white p-4 rounded-3xl shadow-2xl shadow-brand-orange/40 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all z-50">
        <Plus size={24} />
        <span className="text-xs font-black uppercase tracking-widest mr-2 italic">Ask a Question</span>
      </button>
    </motion.div>
  );
}
