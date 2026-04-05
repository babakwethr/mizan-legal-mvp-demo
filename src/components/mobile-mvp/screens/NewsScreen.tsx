import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, User, Edit3, Newspaper, Bell, Info, CheckCircle2, ChevronRight, Bookmark } from 'lucide-react';
import { Card } from '../Shared';
import { ScreenProps } from '../types';

interface NewsItem {
  id: string;
  category: string;
  badge: 'NEW' | 'UPDATE' | 'ALERT' | 'INFO' | 'LAW';
  badgeColor: string;
  title: string;
  source: string;
  time: string;
  desc?: string;
  relevance?: string;
  action?: string;
  featured?: boolean;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: '1',
    category: 'Labor',
    badge: 'NEW',
    badgeColor: '#FF6B00',
    title: 'UAE increases minimum wage for skilled workers — effective April 2025',
    source: 'MOHRE Official · mohre.gov.ae',
    time: '2 hours ago',
    desc: 'The Ministry of Human Resources has announced new minimum salary thresholds for skilled employment visa holders, rising from AED 2,000 to AED 3,500 effective April 1, 2025.',
    relevance: 'This affects your employment visa — your employer must update your contract by April 1.',
    featured: true
  },
  {
    id: '2',
    category: 'Tenancy',
    badge: 'ALERT',
    badgeColor: '#DC2626',
    title: 'Ejari late registration — new AED 1,000 fine from April 1',
    source: 'DLD · Dubai Land Department',
    time: '1 day ago',
    action: '→ Your Ejari expires Jul 24 — renew early'
  },
  {
    id: '3',
    category: 'Visa',
    badge: 'UPDATE',
    badgeColor: '#1A56DB',
    title: 'Golden Visa now available for nurses and teachers with 5+ years UAE experience',
    source: 'ICA · Federal Authority',
    time: '3 days ago',
    action: '→ Check your eligibility in 2 minutes'
  }
];

export default function NewsScreen(props: ScreenProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [activeTab, setActiveTab] = useState('For you');

  return (
    <div className="flex flex-col h-full bg-[#E8E8ED]">
      {/* Header */}
      <div className="px-5 pt-1 bg-[#E8E8ED] shrink-0 border-b border-black/5 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {selectedArticle && (
              <button 
                onClick={() => setSelectedArticle(null)}
                className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm"
              >
                <ArrowLeft className="w-5 h-5 text-black/50" />
              </button>
            )}
            <div>
              <h1 className="text-[20px] font-black text-[#1C1C1E] leading-none uppercase italic tracking-tighter">
                {selectedArticle ? 'LEGAL' : 'LEGAL'}
              </h1>
              <span className="text-[22px] font-black uppercase italic tracking-tighter bg-gradient-to-r from-[#FF6B00] via-[#E91E8C] to-[#6B21A8] bg-clip-text text-transparent">
                {selectedArticle ? 'UPDATE ›' : 'NEWS ›'}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {!selectedArticle && (
              <div className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm">
                <Search className="w-4.5 h-4.5 text-black/40" />
              </div>
            )}
            <div className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm overflow-hidden">
               <Bookmark className="w-4.5 h-4.5 text-black/40" />
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!selectedArticle ? (
            <motion.div
              key="feed-header"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Personalization Chip */}
              <div className="bg-white rounded-xl p-2.5 flex items-center gap-3 shadow-sm border border-black/5">
                <div className="w-8 h-8 rounded-lg bg-[#FFF0E6] flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#FF6B00]" />
                </div>
                <div className="flex-1">
                  <div className="text-[11px] font-black text-[#1C1C1E] uppercase italic tracking-tight leading-none mb-0.5">Personalized for Sarah</div>
                  <div className="text-[10px] text-black/40 font-medium uppercase italic">Employment visa · Engineer · Dubai</div>
                </div>
                <button className="text-[10px] font-black text-[#FF6B00] uppercase italic tracking-tight">Edit ›</button>
              </div>

              {/* Tabs */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                {['For you', 'Labor', 'Tenancy', 'Visa', 'Courts'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-full text-[11px] font-black uppercase italic tracking-tight transition-all border shrink-0 ${
                      activeTab === tab 
                        ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md' 
                        : 'bg-white text-black/40 border-black/5 shadow-sm'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
             <motion.div
               key="article-header"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="text-[13px] font-bold text-black/40 uppercase italic tracking-widest pt-2"
             >
               Legal News
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pb-10 pt-4 space-y-3">
        <AnimatePresence mode="wait">
          {!selectedArticle ? (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
               {/* Back to home simulated */}
               <button 
                  onClick={() => props.setScreen('home')}
                  className="hidden" // Just to have it available if needed
                />

              {NEWS_DATA.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedArticle(item)}
                  className={`w-full text-left bg-white rounded-[16px] shadow-sm overflow-hidden transition-all active:scale-[0.98] ${item.featured ? 'p-0' : 'p-4 flex gap-3'}`}
                >
                  {item.featured ? (
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="text-[14px] font-black text-[#1C1C1E] uppercase italic tracking-tight leading-snug flex-1">{item.title}</h3>
                        <span className="text-[9px] font-black bg-[#FF6B00] text-white px-2 py-1 rounded-md uppercase italic shrink-0">NEW</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-bold text-black/35 uppercase italic">
                        <span>{item.source}</span>
                        <span>{item.time}</span>
                      </div>
                      <p className="text-[12px] text-black/50 leading-relaxed font-medium">{item.desc}</p>
                      <div className="bg-[#FFF0E6] rounded-xl p-3 flex gap-2.5 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0 mt-1.5" />
                        <p className="text-[11px] text-[#92400E] font-bold leading-tight italic">{item.relevance}</p>
                      </div>
                      <div className="flex justify-end pt-1">
                        <span className="text-[11px] font-black text-[#FF6B00] uppercase italic tracking-tight flex items-center gap-1">Read full update <ChevronRight className="w-3 h-3" /></span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="shrink-0 pt-1">
                        <span className="text-[9px] font-black px-2.5 py-1 rounded-md uppercase italic" style={{ backgroundColor: item.badgeColor + '20', color: item.badgeColor }}>{item.badge}</span>
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <h3 className="text-[13px] font-black text-[#1C1C1E] uppercase italic tracking-tight leading-snug truncate">{item.title}</h3>
                        <div className="text-[10px] font-bold text-black/35 uppercase italic">{item.source} · {item.time}</div>
                        {item.action && (
                          <div className="text-[10px] font-black text-[#FF6B00] uppercase italic tracking-tight pt-1">{item.action}</div>
                        )}
                      </div>
                    </>
                  )}
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Article Hero */}
              <div className="bg-gradient-to-br from-[#1B3A6B] to-[#2563EB] rounded-[18px] p-6 text-white shadow-xl relative overflow-hidden">
                 <div className="relative z-10">
                    <span className="inline-block bg-white/20 text-white rounded-md px-2.5 py-1 text-[10px] font-black uppercase italic tracking-widest mb-3.5">
                      NEW · MOHRE
                    </span>
                    <h2 className="text-[18px] font-black text-white leading-tight uppercase italic tracking-tight mb-2.5">
                      {selectedArticle.title}
                    </h2>
                    <div className="flex items-center gap-2.5 text-[10px] font-bold text-white/60 uppercase italic tracking-wider">
                       <span>mohre.gov.ae</span>
                       <div className="w-1 h-1 rounded-full bg-white/30" />
                       <span>March 5, 2025 · 2 hours ago</span>
                    </div>
                 </div>
                 <Newspaper className="absolute right-[-15px] bottom-[-15px] w-28 h-28 text-white/10" />
              </div>

              {/* Plain Language Box */}
              <Card className="overflow-hidden bg-white border-0 shadow-md">
                <div className="bg-[#FFF0E6] p-3.5 px-4 flex items-center gap-2.5 border-b border-orange-100">
                  <div className="w-7 h-7 rounded-lg bg-[#FF6B00] flex items-center justify-center shrink-0">
                    <Info className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-[12px] font-black text-[#92400E] uppercase italic tracking-tight">What this means in plain language</h3>
                </div>
                <div className="p-4">
                  <p className="text-[13px] text-[#1C1C1E] leading-relaxed font-bold uppercase italic tracking-tighter opacity-80">
                    The UAE government has raised the minimum salary required for skilled employment visas.
                  </p>
                  <p className="text-[13px] text-[#1C1C1E] leading-relaxed font-medium mt-2">
                    If you hold a skilled employment visa (engineer, technician, specialist), your employer must pay you at least <strong className="font-black text-[#FF6B00]">AED 3,500 per month</strong> from April 1, 2025. The previous minimum was AED 2,000.
                  </p>
                  <p className="text-[13px] text-[#1C1C1E] leading-relaxed font-medium mt-2">
                    If your current salary is below AED 3,500, your employer is legally required to increase it. This is not optional.
                  </p>
                </div>
              </Card>

              {/* What to do */}
              <Card className="overflow-hidden bg-white border-0 shadow-md">
                 <div className="p-3.5 px-4 border-b border-black/5 flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-[#ECFDF5] flex items-center justify-center shrink-0">
                       <CheckCircle2 className="w-4.5 h-4.5 text-[#059669]" />
                    </div>
                    <h3 className="text-[13px] font-black text-[#1C1C1E] uppercase italic tracking-tight">What you should do</h3>
                 </div>
                 <div className="divide-y divide-black/5">
                    {[
                      { text: 'Check if your current salary is <strong>below AED 3,500</strong>', action: 'Check →' },
                      { text: 'If yes — speak to HR before <strong>April 1</strong> to request the mandatory increase' },
                      { text: 'If employer refuses — file a MOHRE complaint after April 1', action: 'File →' }
                    ].map((step, i) => (
                      <div key={i} className="flex gap-3.5 p-4 items-center">
                        <div className="w-5 h-5 rounded-full bg-[#34C759] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                        </div>
                        <p className="flex-1 text-[12px] text-black/60 leading-snug font-medium" dangerouslySetInnerHTML={{ __html: step.text }} />
                        {step.action && (
                          <button className="text-[11px] font-black text-[#FF6B00] uppercase italic tracking-tight">{step.action}</button>
                        )}
                      </div>
                    ))}
                 </div>
              </Card>

              {/* Related Articles */}
              <div className="space-y-2.5">
                <h3 className="text-[11px] font-black text-black/40 uppercase italic tracking-wider ml-1">Related Articles</h3>
                {[
                  { badge: 'UPDATE', color: '#1A56DB', bg: '#EEF2FF', title: 'How to file a salary complaint with MOHRE in 2025' },
                  { badge: 'NEW', color: '#FF6B00', bg: '#FFF0E6', title: 'Skilled vs unskilled visa — what category are you?' }
                ].map((rel, i) => (
                  <button key={i} className="w-full flex items-center gap-3.5 bg-white p-3.5 rounded-xl shadow-sm border border-black/5 text-left active:scale-[0.98]">
                    <span 
                      className="text-[9px] font-black px-2 py-0.5 rounded-md uppercase italic shrink-0"
                      style={{ color: rel.color, backgroundColor: rel.bg }}
                    >
                      {rel.badge}
                    </span>
                    <span className="flex-1 text-[12px] font-bold text-[#1C1C1E] uppercase italic tracking-tight leading-snug truncate">
                      {rel.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-black/20" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

