import React from 'react';
import { 
  ArrowLeft, 
  ChevronRight, 
  Scale, 
  Star, 
  Zap, 
  ShieldCheck, 
  Globe,
  MessageSquare,
  Search
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, TabBar } from '../Shared';
import { motion } from 'framer-motion';

const LawyerCard = ({ 
  name, 
  firm, 
  specialties, 
  rating, 
  reviews, 
  responseTime, 
  casesWon, 
  satisfaction, 
  isTopPick = false,
  logoBg = "linear-gradient(135deg,#1B3A6B,#2563EB)",
  initials = "AM",
  languages = "Arabic · English"
}: { 
  name?: string, 
  firm: string, 
  specialties: string, 
  rating: number, 
  reviews: number, 
  responseTime: string, 
  casesWon: number, 
  satisfaction: string, 
  isTopPick?: boolean,
  logoBg?: string,
  initials?: string,
  languages?: string
}) => (
  <Card className={`p-4 ${isTopPick ? 'border-2 border-[#FF6B00]' : ''}`}>
    {isTopPick && (
      <div className="bg-[#FF6B00] text-white rounded-full px-2.5 py-0.5 text-[9px] font-black inline-block mb-3 tracking-wider uppercase">
        ⭐ BEST MATCH FOR YOUR CASE
      </div>
    )}
    
    <div className="flex items-start gap-3 mb-3">
      <div 
        className="w-[46px] h-[46px] rounded-[14px] flex items-center justify-center text-[15px] font-black text-white shrink-0"
        style={{ background: logoBg }}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-[15px] font-extrabold text-[#1C1C1E] tracking-tight leading-tight uppercase italic">{firm}</h4>
        <div className="text-[11px] text-black/40 mt-0.5 font-medium">{specialties}</div>
      </div>
      <div className="flex flex-col items-end">
        <div className="flex items-center gap-1">
          <Star size={12} fill="#FFB800" color="#FFB800" />
          <span className="text-[14px] font-black text-[#1C1C1E]">{rating}</span>
        </div>
        <div className="text-[10px] text-black/30 font-medium whitespace-nowrap">({reviews})</div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-2 mb-3.5">
      <div className="bg-[#F5F4F0] rounded-[10px] p-2.5 text-center">
        <div className="text-[16px] font-black text-[#FF6B00] tracking-tighter leading-none">{responseTime}</div>
        <div className="text-[9px] font-bold text-black/35 mt-1 uppercase tracking-wider">Response</div>
      </div>
      <div className="bg-[#F5F4F0] rounded-[10px] p-2.5 text-center">
        <div className="text-[16px] font-black text-[#1C1C1E] tracking-tighter leading-none">{casesWon}</div>
        <div className="text-[9px] font-bold text-black/35 mt-1 uppercase tracking-wider">Cases won</div>
      </div>
      <div className="bg-[#F5F4F0] rounded-[10px] p-2.5 text-center">
        <div className="text-[16px] font-black text-[#34C759] tracking-tighter leading-none">{satisfaction}</div>
        <div className="text-[9px] font-bold text-black/35 mt-1 uppercase tracking-wider">Happy</div>
      </div>
    </div>

    <div className="flex flex-wrap gap-1.5 mb-4">
      <Badge variant="default" className="bg-[#F5F4F0] text-black/50 border-none">{languages}</Badge>
      <Badge variant="default" className="bg-[#F5F4F0] text-black/50 border-none">UAE PASS verified</Badge>
    </div>

    <div className="flex gap-2">
      <button className="flex-1 bg-[#FF6B00] text-white rounded-[12px] py-3 text-[13px] font-black shadow-lg shadow-orange-500/20 active:scale-95 transition-all">
        Send my case →
      </button>
      <button className="flex-1 bg-white border border-black/10 text-[#1C1C1E] rounded-[12px] py-3 text-[13px] font-bold active:scale-95 transition-all">
        View profile
      </button>
    </div>
  </Card>
);

export default function MatchingScreen(props: ScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      {/* Header */}
      <div className="pt-14 pb-4 px-6 bg-[#E8E8ED] shrink-0 border-b border-black/5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => props.setScreen('chat')} className="w-[34px] h-[34px] rounded-full bg-white border border-black/10 flex items-center justify-center shadow-sm">
            <ArrowLeft size={16} color="black" />
          </button>
          <div className="flex-1">
            <h1 className="text-[20px] font-black text-[#1C1C1E] tracking-tighter uppercase leading-none">Matched Lawyers</h1>
            <div className="text-[12px] text-black/40 mt-0.5">6 verified firms · Tenancy · Dubai</div>
          </div>
        </div>

        {/* Diagnosis Chip */}
        <div className="bg-white rounded-[14px] p-3 flex items-center gap-3 shadow-sm mb-4 border border-black/5">
          <div className="w-9 h-9 rounded-[10px] bg-[#EDE9FE] flex items-center justify-center shrink-0">
            <Scale size={18} color="#7C3AED" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold text-black/35 uppercase tracking-wider mb-0.5 leading-none">AI diagnosed issue</div>
            <div className="text-[14px] font-black text-[#1C1C1E] tracking-tight truncate uppercase italic">Illegal Eviction & Dispute</div>
          </div>
          <button className="text-[11px] font-black text-[#FF6B00] uppercase tracking-wider">Change ›</button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {['Best match', 'Top rated', 'Fastest reply', 'Lowest fee'].map((filter, i) => (
            <button 
              key={filter} 
              className={`px-4 py-2 rounded-full text-[11px] font-black transition-all whitespace-nowrap border ${
                i === 0 ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md' : 'bg-white text-black/45 border-black/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4.5 py-4 space-y-4 pb-24 no-scrollbar">
        <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">
          Showing matches based on your case history
        </div>

        <LawyerCard 
          firm="Al Marzouqi & Partners"
          specialties="Labor · Tenancy · Employment · Dubai"
          rating={4.9}
          reviews={142}
          responseTime="2h"
          casesWon={142}
          satisfaction="98%"
          isTopPick
        />

        <LawyerCard 
          firm="Khalil Legal Group"
          specialties="Tenancy · Immigration · UAE"
          rating={4.7}
          reviews={98}
          responseTime="4h"
          casesWon={98}
          satisfaction="95%"
          logoBg="linear-gradient(135deg,#059669,#047857)"
          initials="KL"
          languages="English · Hindi · Urdu"
        />

        <LawyerCard 
          firm="Rashidi & Associates"
          specialties="Civil · Tenancy · Labor · Sharjah"
          rating={4.6}
          reviews={67}
          responseTime="8h"
          casesWon={67}
          satisfaction="92%"
          logoBg="linear-gradient(135deg,#7C3AED,#4C1D95)"
          initials="RA"
        />
      </div>

      <TabBar {...props} />
    </div>
  );
};
