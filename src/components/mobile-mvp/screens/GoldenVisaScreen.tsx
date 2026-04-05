import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, CheckCircle2, AlertCircle, ChevronRight, Briefcase, GraduationCap, Building2, Palette, Activity, Landmark } from 'lucide-react';
import { Card } from '../Shared';
import { ScreenProps } from '../types';

type QuestionID = 1 | 2 | 3 | 4 | 5;

interface Option {
  id: string;
  label: string;
  icon: React.ReactNode;
  bg: string;
}

const QUESTIONS = {
  1: {
    title: 'How long have you lived in the UAE?',
    options: [
      { id: '1-2', label: '1–2 years', icon: '🇦🇪', bg: '#F5F4F0' },
      { id: '3-5', label: '3–5 years', icon: '🇦🇪', bg: '#F5F4F0' },
      { id: '5-10', label: '5–10 years', icon: '🇦🇪', bg: '#F5F4F0' },
      { id: '10+', label: '10+ years', icon: '🇦🇪', bg: '#F5F4F0' },
    ]
  },
  2: {
    title: 'What best describes your work?',
    options: [
      { id: 'business', label: 'Business owner / Entrepreneur', icon: <Building2 className="w-4 h-4" />, bg: '#EEF2FF' },
      { id: 'engineer', label: 'Engineer / Technical specialist', icon: <Activity className="w-4 h-4" />, bg: '#FFF7E0' },
      { id: 'doctor', label: 'Doctor / Healthcare professional', icon: <Activity className="w-4 h-4" />, bg: '#ECFDF5' },
      { id: 'creative', label: 'Creative / Artist / Athlete', icon: <Palette className="w-4 h-4" />, bg: '#EDE9FE' },
      { id: 'other', label: 'Other / Employee', icon: <Briefcase className="w-4 h-4" />, bg: '#F5F4F0' },
    ]
  }
};

export default function GoldenVisaScreen(props: ScreenProps) {
  const [step, setStep] = useState<QuestionID | 'result'>(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleOptionSelect = (optId: string) => {
    setAnswers(prev => ({ ...prev, [step as number]: optId }));
  };

  const handleNext = () => {
    if (step === 1) setStep(2);
    else if (step === 2) setStep('result');
  };

  const progress = typeof step === 'number' ? (step / 5) * 100 : 100;

  return (
    <div className="flex flex-col h-full bg-[#E8E8ED]">
      {/* Header */}
      <div className="px-5 pt-1 bg-[#E8E8ED] shrink-0">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={step === 'result' ? () => setStep(2) : () => props.setScreen('home')}
            className="w-9 h-9 rounded-full bg-white border border-black/5 flex items-center justify-center shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 text-black/50" />
          </button>
          <div>
            <h1 className="text-[20px] font-black text-[#1C1C1E] leading-none uppercase italic tracking-tighter">
              {step === 'result' ? 'YOUR' : 'GOLDEN'}
            </h1>
            <span className="text-[22px] font-black uppercase italic tracking-tighter bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FBBF24] bg-clip-text text-transparent">
              {step === 'result' ? 'RESULT ›' : 'VISA CHECK ›'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pb-10 space-y-4">
        <AnimatePresence mode="wait">
          {step !== 'result' ? (
            <motion.div
              key="question"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Promo Banner */}
              {step === 1 && (
                <div className="bg-gradient-to-br from-[#1B3A6B] to-[#2563EB] rounded-[16px] p-[16px_18px] flex items-center gap-4 shadow-lg">
                  <div className="w-12 h-12 rounded-[14px] bg-white/15 flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6 text-[#FBBF24]" />
                  </div>
                  <div>
                    <h2 className="text-[16px] font-black text-white leading-tight mb-1 uppercase italic tracking-tight">10-year UAE Golden Visa</h2>
                    <p className="text-[11px] text-white/60 leading-tight font-medium">Hundreds of thousands of UAE residents qualify without knowing. This takes 2 minutes.</p>
                  </div>
                </div>
              )}

              {/* Progress */}
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-black/40 uppercase tracking-wider shrink-0">Question {step} of 5</span>
                <div className="flex-1 h-1.5 bg-black/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-[#D97706] to-[#FBBF24]" 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-[11px] font-black text-[#D97706] italic">{progress}%</span>
              </div>

              {/* Question Card */}
              <Card className="p-[18px] bg-white border-0 shadow-md">
                <p className="text-[10px] font-bold text-black/35 uppercase tracking-[0.08em] mb-1.5">STEP {step} — {step === 1 ? 'YOUR RESIDENCY' : 'YOUR PROFESSION'}</p>
                <h3 className="text-[17px] font-black text-[#1C1C1E] leading-snug mb-4 uppercase italic tracking-tight">
                  {(QUESTIONS as any)[step as number].title}
                </h3>

                <div className="space-y-2">
                  {(QUESTIONS as any)[step as number].options.map((opt: any) => (
                    <button
                      key={opt.id}
                      onClick={() => handleOptionSelect(opt.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                        answers[step as number] === opt.id 
                          ? 'border-[#D97706] bg-[#FFF7E0]' 
                          : 'border-transparent bg-[#F5F4F0]'
                      }`}
                    >
                      <div 
                        className="w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 bg-white shadow-sm text-sm"
                        style={{ backgroundColor: opt.bg }}
                      >
                        {opt.icon}
                      </div>
                      <span className="flex-1 text-left text-[13px] font-bold text-[#1C1C1E] uppercase italic tracking-tight">{opt.label}</span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        answers[step as number] === opt.id ? 'bg-[#D97706] border-[#D97706]' : 'border-black/15'
                      }`}>
                        {answers[step as number] === opt.id && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Navigation */}
              <div className="flex gap-2.5">
                <button 
                  className="flex-1 bg-white border border-black/10 rounded-xl p-3.5 text-[13px] font-bold text-[#1C1C1E] uppercase italic"
                  disabled={step === 1}
                  onClick={() => setStep(step === 2 ? 1 : 1)}
                >
                  ← Back
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!answers[step as number]}
                  className="flex-[2] bg-gradient-to-br from-[#D97706] to-[#F59E0B] text-white rounded-xl p-3.5 text-[14px] font-black uppercase italic tracking-tight shadow-lg disabled:opacity-50"
                >
                  Next question →
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-3"
            >
              {/* Qualify Hero */}
              <div className="bg-gradient-to-br from-[#1B3A6B] to-[#1E40AF] rounded-[18px] p-6 text-center shadow-xl">
                <span className="text-[44px] block mb-2.5">🏆</span>
                <h2 className="text-[22px] font-black text-white leading-none mb-1.5 uppercase italic tracking-tight">You likely qualify!</h2>
                <p className="text-[13px] text-white/60 leading-relaxed font-medium mb-3.5">
                  Based on your answers — Senior Engineer with 8 years UAE experience
                </p>
                <div className="inline-block bg-gradient-to-br from-[#D97706] to-[#FBBF24] rounded-full px-4.5 py-1.5 text-[12px] font-black text-white uppercase italic shadow-md">
                  ⭐ Golden Visa Eligible
                </div>
              </div>

              {/* Best Category */}
              <Card className="overflow-hidden bg-white border-0">
                <div className="p-3.5 px-4 border-b border-black/5 flex items-center gap-2">
                  <div className="p-1.5 bg-[#FFF7E0] rounded-lg text-[#D97706]">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-[13px] font-black uppercase italic tracking-tight">BEST QUALIFYING CATEGORY</h3>
                </div>
                <div className="p-4">
                  <div className="text-[16px] font-black text-[#D97706] uppercase italic tracking-tight mb-1">Specialized Talent — Engineering</div>
                  <p className="text-[12px] text-black/50 leading-relaxed font-medium mb-4">For engineers and technical specialists with a UAE-recognized degree and 5+ years active UAE experience.</p>
                  
                  <div className="space-y-2.5">
                    {[
                      { label: 'Engineering degree', status: 'confirmed', pass: true },
                      { label: '8 years UAE experience', status: 'exceeds 5-year minimum', pass: true },
                      { label: 'Active employment contract', status: 'confirmed', pass: true },
                      { label: 'UAE Engineers Association membership', status: 'strengthens application', pass: 'warn' },
                    ].map((crit, i) => (
                      <div key={i} className="flex gap-2.5 items-center">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${crit.pass === true ? 'bg-[#34C759]' : 'bg-[#FF9500]'}`}>
                          {crit.pass === true ? <CheckCircle2 className="w-3.5 h-3.5 text-white" /> : <AlertCircle className="w-3.5 h-3.5 text-white" />}
                        </div>
                        <p className="text-[12px] text-black/60 font-medium leading-tight">
                          <strong className="text-[#1C1C1E] font-black italic">{crit.label}</strong> — {crit.status} {crit.pass === true ? '✓' : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Other Categories */}
              <Card className="p-4 bg-white border-0">
                <h3 className="text-[11px] font-black text-[#1C1C1E] uppercase italic mb-3">OTHER CATEGORIES YOU MAY QUALIFY FOR</h3>
                <div className="space-y-2">
                  {[
                    { name: 'Property Owner (AED 2M+ property)', status: 'Check →', color: '#34C759', bg: '#ECFDF5' },
                    { name: 'Outstanding Graduate (top UAE university)', status: 'Possible', color: '#FF9500', bg: '#FFF5E6' },
                    { name: 'Investor (AED 2M+ UAE investment)', status: 'Unlikely', color: 'rgba(0,0,0,0.3)', bg: '#F5F4F0' },
                  ].map((cat, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-t border-black/5 first:border-0">
                      <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }} />
                      <span className="flex-1 text-[12px] font-bold text-black/60 uppercase italic tracking-tight">{cat.name}</span>
                      <span 
                        className="text-[10px] font-black px-2.5 py-1 rounded-full uppercase italic"
                        style={{ backgroundColor: cat.bg, color: cat.color }}
                      >
                        {cat.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Apply Action */}
              <button 
                onClick={() => props.setScreen('chat')}
                className="w-full bg-gradient-to-br from-[#D97706] to-[#F59E0B] p-4 rounded-[16px] flex items-center justify-between shadow-xl active:scale-[0.98] transition-transform"
              >
                <div className="text-left">
                  <div className="text-[15px] font-black text-white uppercase italic tracking-tight mb-0.5">Apply for Golden Visa</div>
                  <div className="text-[11px] text-white/70 font-medium uppercase italic">Mizan prepares and submits your full application to ICA</div>
                </div>
                <div className="bg-white/20 border border-white/30 rounded-xl px-3.5 py-2 text-center shrink-0">
                  <span className="text-[9px] font-black text-white/70 block leading-tight">AED</span>
                  <span className="text-[20px] font-black text-white block leading-none italic tracking-tighter">300</span>
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

