'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ScreenProps } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', native: 'English', flag: '🇬🇧', label: 'Continue in English' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇦🇪', label: 'المتابعة بالعربية' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', flag: '🇮🇳', label: 'हिंदी में जारी रखें' },
  { code: 'ur', name: 'Urdu', native: 'اردو', flag: '🇵🇰', label: 'اردو میں جاری رکھیں' },
  { code: 'tl', name: 'Filipino', native: 'Filipino', flag: '🇵🇭', label: 'Magpatuloy' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺', label: 'Продолжить' },
];

export default function LandingSplash({ setScreen }: ScreenProps) {
  const [selected, setSelected] = useState('en');

  const selectedLang = languages.find(l => l.code === selected) || languages[0];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full bg-[#E8E8ED] font-sans"
    >
      {/* Brand Block */}
      <div className="pt-12 px-6 pb-4">
        <div className="flex items-center gap-2 mb-5">
           <div className="w-9 h-9 bg-[#FF6B00] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L8 6.5h4L10 2z" fill="#fff"/>
                <path d="M6 8L4 12.5h4L6 8z" fill="#fff" opacity=".85"/>
                <path d="M14 8L12 12.5h4L14 8z" fill="#fff" opacity=".85"/>
                <line x1="4" y1="12.5" x2="16" y2="12.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="10" y1="12.5" x2="10" y2="17" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
           </div>
           <span className="text-xl font-black text-[#1C1C1E] tracking-tighter">Mizan <span className="text-sm font-normal text-gray-400 ml-1">ميزان</span></span>
        </div>
        
        <h1 className="text-[32px] font-black text-[#1C1C1E] tracking-tighter leading-none mb-1 uppercase">CHOOSE</h1>
        <span className="text-[32px] font-black tracking-tighter leading-none bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent uppercase">
          YOUR LANGUAGE ›
        </span>
        <p className="text-sm text-gray-400 font-medium leading-relaxed mt-2">We'll show everything in the language you pick.</p>
      </div>

      <div className="px-5 mt-2">
        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Select · اختر · चुनें · Piliin · Выбрать</div>
        
        <div className="grid grid-cols-2 gap-2.5">
          {languages.map((lang, i) => (
            <motion.button 
              key={lang.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(lang.code)}
              className={`p-3 rounded-2xl flex items-center gap-3 border-2 transition-all active:scale-95 ${
                selected === lang.code ? 'bg-white border-[#FF6B00] shadow-xl shadow-orange-500/5' : 'bg-white border-transparent shadow-sm'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-xl shrink-0">
                {lang.flag}
              </div>
              <div className="text-left min-w-0">
                <div className="text-[13px] font-black text-[#1C1C1E] tracking-tight truncate leading-none">{lang.name}</div>
                <div className="text-[11px] text-gray-400 font-medium truncate mt-1 leading-none">{lang.native}</div>
              </div>
              {selected === lang.code && (
                <div className="ml-auto flex items-center justify-center">
                   <div className="w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center shadow-lg shadow-orange-500/30 animate-in zoom-in duration-300">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                   </div>
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-auto px-5 pb-8">
        <button 
          onClick={() => setScreen('role-select')}
          className="w-full bg-[#1C1C1E] text-white rounded-2xl p-[14px] flex items-center justify-between transition-transform active:scale-[0.98] shadow-2xl shadow-black/20"
        >
          <div className="w-8 h-8"></div>
          <span className="text-[15px] font-black">{selectedLang.label}</span>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
        </button>
        <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-widest mt-6">Trusted by 12,000+ residents</p>
      </div>
    </motion.div>
  );
}
