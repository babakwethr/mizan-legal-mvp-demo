import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, AlertTriangle, ShieldAlert, FileX, Scale, Home, Gavel, Phone, XCircle, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../Shared';
import { ScreenProps } from '../types';

type SituationID = 'arrest' | 'deportation' | 'cancellation' | 'eviction' | 'salary' | 'police';

interface Situation {
  id: SituationID;
  title: string;
  sub: string;
  icon: React.ReactNode;
  bg: string;
  color: string;
  urgent?: string;
}

const SITUATIONS: Situation[] = [
  {
    id: 'arrest',
    title: 'ARRESTED OR DETAINED',
    sub: 'Your rights, who to call, what to say and not say',
    icon: <ShieldAlert className="w-5 h-5" />,
    bg: '#FEF2F2',
    color: '#DC2626',
    urgent: 'Most urgent'
  },
  {
    id: 'deportation',
    title: 'DEPORTATION NOTICE',
    sub: 'Appeal process, timeline, and legal options',
    icon: <FileX className="w-5 h-5" />,
    bg: '#FEF2F2',
    color: '#DC2626',
    urgent: 'Act now'
  },
  {
    id: 'cancellation',
    title: 'VISA CANCELLED BY EMPLOYER',
    sub: 'Grace period, MOHRE complaint, and next steps',
    icon: <FileX className="w-5 h-5" />,
    bg: '#FFF0E6',
    color: '#FF6B00'
  },
  {
    id: 'eviction',
    title: 'EMERGENCY EVICTION ORDER',
    sub: 'Rental disputes center, injunction, your rights',
    icon: <Home className="w-5 h-5" />,
    bg: '#FFF0E6',
    color: '#FF6B00'
  },
  {
    id: 'salary',
    title: 'EMPLOYER REFUSING SALARY',
    sub: 'MOHRE complaint, labor court, evidence needed',
    icon: <Scale className="w-5 h-5" />,
    bg: '#EEF2FF',
    color: '#1A56DB'
  },
  {
    id: 'police',
    title: 'POLICE COMPLAINT FILED',
    sub: 'Your rights, legal representation, bail options',
    icon: <Gavel className="w-5 h-5" />,
    bg: '#ECFDF5',
    color: '#059669'
  }
];

export default function EmergencyScreen(props: ScreenProps) {
  const [selectedSituation, setSelectedSituation] = useState<SituationID | null>(null);

  const sit = SITUATIONS.find(s => s.id === selectedSituation);

  return (
    <div className={`flex flex-col h-full ${selectedSituation ? 'bg-[#E8E8ED]' : 'bg-[#E8E8ED]'}`}>
      {/* Header */}
      <div className={`px-5 pt-1 shrink-0 ${selectedSituation ? 'bg-[#FEF2F2]' : 'bg-[#E8E8ED]'}`}>
        {/* Fake Status Bar with Emergency Label */}
        {selectedSituation && (
          <div className="flex justify-between items-center py-2">
            <span className="text-[15px] font-bold text-[#DC2626]">9:41</span>
            <div className="bg-[#DC2626] text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
              🚨 Emergency
            </div>
            <div className="w-12 h-1" />
          </div>
        )}
        
        <div className="flex items-center gap-3 mb-4 mt-2">
          <button 
            onClick={selectedSituation ? () => setSelectedSituation(null) : () => props.setScreen('home')}
            className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 text-black/50" />
          </button>
          <div>
            <h1 className="text-[20px] font-black text-[#1C1C1E] leading-none uppercase italic tracking-tighter">
              {selectedSituation ? 'VISA' : 'EMERGENCY'}
            </h1>
            <span className={`text-[22px] font-black uppercase italic tracking-tighter bg-gradient-to-r ${selectedSituation ? 'from-[#DC2626] to-[#FF6B00]' : 'from-[#DC2626] to-[#FF6B00]'} bg-clip-text text-transparent`}>
              {selectedSituation ? 'CANCELLED ›' : 'GUIDE ›'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pb-10 space-y-3 pt-4">
        <AnimatePresence mode="wait">
          {!selectedSituation ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {/* Help Banner */}
              <div className="bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-[16px] p-[16px_18px] flex items-center gap-4 shadow-lg">
                <div className="w-11 h-11 rounded-[13px] bg-white/15 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-[16px] font-black text-white leading-tight mb-1 uppercase italic">Something urgent happened?</h2>
                  <p className="text-[12px] text-white/70 leading-tight">Select your situation for step-by-step guidance and your rights</p>
                </div>
              </div>

              <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-black/30 mb-3 ml-1">SELECT YOUR SITUATION</p>

              <div className="space-y-2.5">
                {SITUATIONS.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSituation(s.id)}
                    className={`w-full flex items-center gap-3.5 bg-white p-3.5 rounded-[16px] shadow-sm border-2 transition-all active:scale-[0.98] ${s.urgent ? 'border-[#DC2626]/20' : 'border-transparent'}`}
                  >
                    <div className="w-11 h-11 rounded-[13px] flex items-center justify-center shrink-0" style={{ backgroundColor: s.bg, color: s.color }}>
                      {s.icon}
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-[14px] font-black text-[#1C1C1E] leading-tight mb-1 uppercase italic tracking-tight">{s.title}</div>
                      <div className="text-[11px] text-black/40 leading-tight font-medium">{s.sub}</div>
                    </div>
                    {s.urgent ? (
                      <span className="text-[9px] font-black bg-[#FEF2F2] text-[#DC2626] rounded-full px-2 py-1 uppercase italic">{s.urgent}</span>
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-[#F5F4F0] flex items-center justify-center shrink-0">
                        <ChevronRight className="w-3 h-3 text-black/30" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="guide"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-3"
            >
              {/* Situation Header */}
              <div className="bg-gradient-to-br from-[#DC2626] to-[#991B1B] rounded-[16px] p-[16px_18px] shadow-lg">
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1.5 block">🚨 EMERGENCY SITUATION</span>
                <h2 className="text-[20px] font-black text-white leading-[1.1] mb-2 uppercase italic">Employer cancelled your visa</h2>
                <p className="text-[12px] text-white/70 leading-relaxed font-medium">Don't panic. You have rights. Here is exactly what to do in the next 24 hours.</p>
              </div>

              {/* Quick Facts */}
              <Card className="p-4 bg-white border-0">
                <h3 className="text-[11px] font-black text-[#1C1C1E] uppercase italic mb-3">KNOW THIS IMMEDIATELY</h3>
                <div className="space-y-1.5">
                  {[
                    { text: 'You have a 30-day grace period after visa cancellation to stay legally in the UAE', color: '#34C759' },
                    { text: 'You can transfer your visa to a new employer within this period without leaving', color: '#34C759' },
                    { text: 'If your employer owes you money, file a MOHRE complaint before leaving the country', color: '#FF9500' },
                    { text: 'Do NOT overstay beyond your grace period — AED 100 daily fine applies', color: '#DC2626' },
                  ].map((fact, i) => (
                    <div key={i} className="flex gap-3 py-1.5 border-t border-black/5 first:border-0 items-start">
                      <div className="w-2 h-2 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: fact.color }} />
                      <p className="text-[12px] text-black/60 leading-relaxed font-medium" dangerouslySetInnerHTML={{ __html: fact.text.replace('30-day grace period', '<strong>30-day grace period</strong>').replace('transfer your visa', '<strong>transfer your visa</strong>').replace('owes you money', '<strong>owes you money</strong>').replace('NOT', '<strong>NOT</strong>') }} />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Steps */}
              <Card className="overflow-hidden bg-white border-0">
                <div className="p-4 border-b border-black/5 flex items-center gap-2">
                  <div className="p-1.5 bg-[#FFF0E6] rounded-lg text-[#FF6B00]">
                    <Scale className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-[13px] font-black uppercase italic tracking-tight">DO THIS RIGHT NOW — STEP BY STEP</h3>
                </div>
                <div className="p-4 pt-2 divide-y divide-black/5">
                  {[
                    { num: '1', title: 'TODAY — Check your grace period start date', desc: 'Your 30 days starts from the cancellation date shown in ICA system. We can check this for you instantly.', action: 'Check my grace period →', color: '#DC2626' },
                    { num: '2', title: 'FILE MOHRE COMPLAINT IF OWED MONEY', desc: 'If your employer owes salary, EOSB, or any dues — file a complaint immediately. Mizan can submit this for you now.', action: 'File MOHRE complaint →', color: '#DC2626' },
                    { num: '3', title: 'CHECK FOR EMPLOYMENT BAN', desc: 'Some cancellations include an employment ban. Check immediately — it affects your ability to find new work in UAE.', action: 'Check employment ban →', color: '#FF9500' },
                    { num: '4', title: 'START JOB SEARCH OR ARRANGE EXIT', desc: 'If staying in UAE, begin job search immediately. If leaving, book travel and confirm no travel ban exists on your name.', color: '#1A56DB' },
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 py-4 first:pt-0">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[11px] font-black shrink-0 mt-1" style={{ backgroundColor: step.color }}>
                        {step.num}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="text-[13px] font-black text-[#1C1C1E] uppercase italic tracking-tight">{step.title}</div>
                        <p className="text-[11px] text-black/50 leading-relaxed font-medium">{step.desc}</p>
                        {step.action && (
                          <button className="mt-2 inline-flex items-center gap-1.5 bg-[#FFF0E6] text-[#FF6B00] text-[10px] font-black uppercase italic px-3 py-1.5 rounded-lg active:scale-95 transition-transform">
                            {step.action}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Do NOT */}
              <div className="bg-[#FEF2F2] rounded-[14px] p-4 border-2 border-[#DC2626]/10 space-y-3">
                <div className="flex items-center gap-2 text-[#DC2626]">
                  <XCircle className="w-4 h-4" />
                  <span className="text-[11px] font-black uppercase italic tracking-widest">Do NOT do these things</span>
                </div>
                <div className="space-y-2">
                  {[
                    'Do not overstay your grace period — heavy daily fines apply',
                    'Do not leave UAE if money is owed to you — much harder to recover from abroad',
                    'Do not sign any new documents without reading them first',
                  ].map((text, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="w-4 h-4 rounded-full bg-[#DC2626] flex items-center justify-center shrink-0 mt-0.5">
                        <XCircle className="w-2.5 h-2.5 text-white" />
                      </div>
                      <p className="text-[12px] text-[#7F1D1D] leading-tight font-medium">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Lawyer Call */}
              <button className="w-full bg-[#1C1C1E] rounded-[16px] p-4 text-left flex items-center gap-3.5 shadow-2xl relative overflow-hidden transition-transform active:scale-95">
                <div className="w-11 h-11 rounded-[12px] bg-[#DC2626] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(220,38,38,0.4)]">
                  <Phone className="w-5 h-5 text-white fill-white" />
                </div>
                <div className="flex-1">
                  <div className="text-[14px] font-black text-white uppercase italic tracking-tight mb-0.5">Emergency lawyer — available now</div>
                  <div className="text-[11px] text-white/45 font-medium">Response in under 30 minutes · UAE-licensed · 24/7</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/5">
                  <ChevronRight className="w-4 h-4 text-white/70" />
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

