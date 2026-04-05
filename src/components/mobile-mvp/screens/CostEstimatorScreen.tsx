import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Scale, Home, Gavel, Calendar, Clock, CheckCircle2, AlertTriangle, BadgePercent, Wallet, FileText, ChevronRight } from 'lucide-react';
import { Card } from '../Shared';
import { ScreenProps } from '../types';

type CaseType = 'labor' | 'tenancy' | 'debt' | 'contract';

interface CaseTypeOption {
  id: CaseType;
  title: string;
  example: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
}

const CASE_TYPES: CaseTypeOption[] = [
  {
    id: 'labor',
    title: 'LABOR DISPUTE',
    example: 'Unpaid salary, termination',
    icon: <Gavel className="w-5 h-5" />,
    color: '#FF6B00',
    bg: '#FFF0E6'
  },
  {
    id: 'tenancy',
    title: 'TENANCY DISPUTE',
    example: 'Eviction, rent, Ejari',
    icon: <Home className="w-5 h-5" />,
    color: '#059669',
    bg: '#ECFDF5'
  },
  {
    id: 'debt',
    title: 'DEBT RECOVERY',
    example: 'Bounced cheque, loans',
    icon: <Calendar className="w-5 h-5" />,
    color: '#1A56DB',
    bg: '#EEF2FF'
  },
  {
    id: 'contract',
    title: 'CONTRACT DISPUTE',
    example: 'Business, services',
    icon: <FileText className="w-5 h-5" />,
    color: '#7C3AED',
    bg: '#EDE9FE'
  }
];

const QUICK_AMOUNTS = [5000, 10000, 28000, 50000, 100000];

export default function CostEstimatorScreen(props: ScreenProps) {
  const [step, setStep] = useState<'input' | 'result'>('input');
  const [selectedType, setSelectedType] = useState<CaseType>('labor');
  const [amount, setAmount] = useState('28,000');

  const handleEstimate = () => {
    setStep('result');
  };

  return (
    <div className="flex flex-col h-full bg-[#E8E8ED]">
      {/* Header */}
      <div className="px-5 pt-1 bg-[#E8E8ED] shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={step === 'result' ? () => setStep('input') : () => props.setScreen('home')}
            className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 text-black/50" />
          </button>
          <div>
            <h1 className="text-[20px] font-black text-[#1C1C1E] leading-none uppercase italic tracking-tighter">
              {step === 'input' ? 'COST' : 'YOUR'}
            </h1>
            <span className="text-[22px] font-black uppercase italic tracking-tighter bg-gradient-to-r from-[#FF6B00] via-[#E91E8C] to-[#6B21A8] bg-clip-text text-transparent">
              {step === 'input' ? 'ESTIMATOR ›' : 'ESTIMATE ›'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pb-10 space-y-3">
        <AnimatePresence mode="wait">
          {step === 'input' ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-black/30 mb-3 ml-1">
                  WHAT IS YOUR CASE TYPE?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CASE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`text-left p-3 rounded-[14px] bg-white shadow-sm border-2 transition-all ${
                        selectedType === type.id ? 'border-[#FF6B00]' : 'border-transparent'
                      }`}
                    >
                      <div 
                        className="w-9 h-9 rounded-[10px] flex items-center justify-center mb-2"
                        style={{ backgroundColor: type.bg, color: type.color }}
                      >
                        {type.icon}
                      </div>
                      <div className="text-[12px] font-black text-[#1C1C1E] leading-tight mb-0.5">
                        {type.title}
                      </div>
                      <div className="text-[10px] text-black/40 leading-tight">
                        {type.example}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <Card className="p-4 bg-white border-0">
                <p className="text-[11px] font-bold tracking-[0.07em] uppercase text-black/40 mb-2.5">
                  CLAIM AMOUNT (OPTIONAL)
                </p>
                <div className="flex items-center gap-2.5">
                  <span className="text-[16px] font-black text-black/40 italic">AED</span>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="flex-1 bg-[#F5F4F0] border border-black/5 rounded-[10px] px-3.5 py-2.5 text-[20px] font-black text-[#1C1C1E] tracking-tighter outline-none italic"
                  />
                </div>
                <p className="text-[10px] text-black/30 mt-2 leading-tight">
                  Helps estimate court filing fees which are % of claim value
                </p>
              </Card>

              <div>
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-black/30 mb-2.5 ml-1">
                  COMMON CLAIM AMOUNTS
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_AMOUNTS.map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val.toLocaleString())}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm border transition-all ${
                        amount.replace(/,/g, '') === val.toString()
                          ? 'bg-[#FF6B00] text-white border-[#FF6B00]'
                          : 'bg-white text-black/50 border-black/5'
                      }`}
                    >
                      AED {val.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleEstimate}
                className="w-full bg-[#FF6B00] text-white rounded-[14px] p-4 text-[15px] font-black italic tracking-tight shadow-[0_4px_14px_rgba(255,107,0,0.35)] uppercase"
              >
                Get my cost estimate →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-3"
            >
              {/* Result Hero */}
              <Card className="p-5 text-center bg-white border-0 shadow-md">
                <p className="text-[11px] font-bold tracking-[0.07em] uppercase text-black/40 mb-1.5">
                  {CASE_TYPES.find(t => t.id === selectedType)?.title} · AED {amount} CLAIM
                </p>
                <p className="text-[16px] font-bold text-black/40 mb-1 leading-none italic">AED</p>
                <h2 className="text-[38px] font-black text-[#1C1C1E] tracking-tighter italic leading-none mb-2">
                  2,500 – 4,500
                </h2>
                <p className="text-[12px] text-black/40 mb-3.5">
                  Estimated total cost including all fees
                </p>
                <div className="h-px bg-black/5 mb-3.5" />
                
                <p className="text-[11px] font-bold tracking-[0.07em] uppercase text-black/35 mb-2">
                  SUCCESS RATE FOR YOUR CASE TYPE
                </p>
                <div className="h-2 bg-[#F5F4F0] rounded-full overflow-hidden mb-1.5">
                  <div className="h-full bg-gradient-to-r from-[#FF6B00] to-[#34C759] rounded-full" style={{ width: '87%' }} />
                </div>
                <div className="flex justify-between items-center px-0.5">
                  <span className="text-[10px] font-bold text-black/35 italic uppercase">Based on 142 similar cases in Dubai</span>
                  <span className="text-[13px] font-black text-[#34C759] italic">87%</span>
                </div>
              </Card>

              {/* Breakdown */}
              <Card className="overflow-hidden bg-white border-0">
                <div className="p-4 border-b border-black/5 flex items-center gap-2">
                  <div className="p-1.5 bg-[#FFF0E6] rounded-lg text-[#FF6B00]">
                    <Wallet className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-[13px] font-black uppercase italic tracking-tight">COST BREAKDOWN</h3>
                </div>
                <div className="divide-y divide-black/5">
                  {[
                    { label: 'Lawyer retainer fee', val: 'AED 1,500 – 3,000', color: '#7C3AED' },
                    { label: 'MOHRE complaint filing', val: 'FREE', color: '#1A56DB', isFree: true },
                    { label: 'Court filing fee (if needed)', val: 'AED 700 – 1,000', color: '#FF9500' },
                    { label: 'Document translation', val: 'AED 100 – 300', color: '#34C759' },
                    { label: 'Enforcement (if judgment won)', val: 'AED 200 – 500', color: '#FF6B00' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center p-3 px-4">
                      <div className="w-2 h-2 rounded-full shrink-0 mr-3" style={{ backgroundColor: row.color }} />
                      <span className="flex-1 text-[12px] text-black/60 font-medium">{row.label}</span>
                      {row.isFree ? (
                        <span className="text-[11px] font-black text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded-full uppercase">Free</span>
                      ) : (
                        <span className="text-[12px] font-black text-[#1C1C1E] italic tracking-tight">{row.val}</span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Timeline */}
              <Card className="overflow-hidden bg-white border-0">
                <div className="p-4 border-b border-black/5 flex items-center gap-2">
                  <div className="p-1.5 bg-[#EEF2FF] rounded-lg text-[#1A56DB]">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-[13px] font-black uppercase italic tracking-tight">EXPECTED TIMELINE</h3>
                </div>
                <div className="divide-y divide-black/5">
                  {[
                    { title: 'MOHRE mediation', dur: 'Usually resolved in ', target: '1–2 weeks', extra: ' · Free', color: '#34C759' },
                    { title: 'Labor court (if needed)', dur: 'Additional ', target: '2–4 months', extra: ' · Fees apply', color: '#FF9500' },
                    { title: 'Judgment & enforcement', dur: 'Additional ', target: '2–6 weeks', extra: ' if employer appeals', color: '#1A56DB' },
                  ].map((row, i) => (
                    <div key={i} className="flex gap-3.5 p-3 px-4">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0 mt-1" style={{ backgroundColor: row.color }} />
                      <div className="space-y-0.5">
                        <div className="text-[12px] font-bold text-[#1C1C1E] uppercase italic tracking-tight">{row.title}</div>
                        <div className="text-[11px] text-black/40">
                          {row.dur}<span className="font-black text-[#FF6B00] italic">{row.target}</span>{row.extra}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Promo */}
              <div className="p-4 rounded-[14px] bg-gradient-to-br from-[#FFF0E6] to-[#FFE0C8] border-2 border-[#FF6B00]/10 flex items-center gap-4">
                <span className="text-2xl">🎟</span>
                <div>
                  <h4 className="text-[13px] font-black text-[#92400E] uppercase italic leading-none mb-1">Premium members save up to 35%</h4>
                  <p className="text-[11px] text-[#B45309] leading-tight font-medium">On legal submissions and typing center fees with a Premium plan (AED 79/month)</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => props.setScreen('matching')}
                  className="flex-1 bg-[#FF6B00] text-white rounded-xl p-3 text-[13px] font-black italic uppercase shadow-[0_3px_10px_rgba(255,107,0,0.3)]"
                >
                  Connect to a lawyer →
                </button>
                <button 
                  onClick={() => setStep('input')}
                  className="flex-1 bg-white border border-black/10 rounded-xl p-3 text-[13px] font-bold text-[#1C1C1E] uppercase italic"
                >
                  Estimate again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

