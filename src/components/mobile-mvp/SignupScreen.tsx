'use client';

import React, { useState } from 'react';
import { ScreenProps } from './types';
import { ArrowRight, Mail, Phone, Lock, ChevronRight } from 'lucide-react';

const SignupScreen: React.FC<ScreenProps> = ({ setScreen }) => {
  const [activeTab, setActiveTab ] = useState<'email' | 'phone'>('email');

  return (
    <div className="flex flex-col h-full bg-[#E8E8ED] font-sans">
      {/* Top Header */}
      <div className="pt-12 px-6 pb-6 bg-[#E8E8ED]">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-[#FF6B00] rounded-lg flex items-center justify-center shadow-lg shadow-orange-500/30">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L7 6h4L9 2z" fill="#fff"/>
              <path d="M5.5 7.5L4 11h3L5.5 7.5z" fill="#fff" opacity=".8"/>
              <path d="M12.5 7.5L11 11h3L12.5 7.5z" fill="#fff" opacity=".8"/>
              <line x1="4.5" y1="11" x2="13.5" y2="11" stroke="#fff" strokeWidth="1.4" strokeLinecap="round"/>
              <line x1="9" y1="11" x2="9" y2="15.5" stroke="#fff" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xl font-black text-[#1A1A1A] tracking-tighter">
            Mizan <span className="text-sm font-normal text-gray-400 ml-1">ميزان</span>
          </span>
        </div>

        <h1 className="text-3xl font-black text-[#1A1A1A] tracking-tighter leading-none mb-1">CREATE YOUR</h1>
        <span className="text-3xl font-black tracking-tighter leading-none bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          ACCOUNT ›
        </span>
      </div>

      {/* Main Container */}
      <div className="flex-1 px-5 flex flex-col gap-4">
        {/* UAE PASS Button */}
        <button 
          onClick={() => setScreen('home')}
          className="w-full bg-[#1C1C1E] rounded-2xl p-[14px] flex items-center gap-4 transition-transform active:scale-[0.98] shadow-xl shadow-black/10 text-left"
        >
          <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
             <div className="text-[10px] font-black text-white leading-none text-center">UAE<br/>PASS</div>
          </div>
          <div className="flex-1">
            <div className="text-sm font-extrabold text-white leading-none">Login with UAE PASS</div>
            <div className="text-[10px] text-white/40 mt-1 uppercase tracking-wider font-bold">Recommended & Secure</div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <ChevronRight className="w-4 h-4 text-white" />
          </div>
        </button>

        {/* Google Signup Button */}
        <button 
          onClick={() => setScreen('home')}
          className="w-full bg-white border border-black/10 rounded-2xl p-[14px] flex items-center gap-4 transition-transform active:scale-[0.98] shadow-sm text-left"
        >
          <div className="w-9 h-9 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
             <svg width="20" height="20" viewBox="0 0 18 18">
                <path d="M17.1 9.2c0-.6-.1-1.2-.2-1.7H9v3.2h4.6c-.2 1-.8 1.9-1.7 2.4v2h2.7c1.6-1.5 2.5-3.6 2.5-5.9z" fill="#4285F4"/>
                <path d="M9 18c2.3 0 4.2-.8 5.6-2.1l-2.7-2c-.8.5-1.8.8-2.9.8-2.2 0-4.1-1.5-4.8-3.5H1.4v2.1C2.8 16 5.7 18 9 18z" fill="#34A853"/>
                <path d="M4.2 11.2c-.2-.5-.3-1-.3-1.5s.1-1 .3-1.5V6.1H1.4C.5 7.6 0 9.2 0 11s.5 3.4 1.4 4.9l2.8-2.2z" fill="#FBBC05"/>
                <path d="M9 3.6c1.2 0 2.3.4 3.2 1.2l2.4-2.4C13.2.9 11.3 0 9 0 5.7 0 2.8 2 1.4 5l2.8 2.2C4.9 5.1 6.8 3.6 9 3.6z" fill="#EA4335"/>
              </svg>
          </div>
          <div className="flex-1 text-sm font-extrabold text-[#1A1A1A]">Continue with Google</div>
          <div className="w-7 h-7 rounded-full bg-black/5 flex items-center justify-center shrink-0">
            <ChevronRight className="w-4 h-4 text-black/30" />
          </div>
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px bg-black/10"></div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">or sign up with</span>
          <div className="flex-1 h-px bg-black/10"></div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl p-[3px] flex gap-1 shadow-sm">
           <button 
             onClick={() => setActiveTab('email')}
             className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'email' ? 'bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20' : 'text-gray-400'}`}
           >
             Email
           </button>
           <button 
             onClick={() => setActiveTab('phone')}
             className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'phone' ? 'bg-[#FF6B00] text-white shadow-lg shadow-orange-500/20' : 'text-gray-400'}`}
           >
             Mobile number
           </button>
        </div>

        {/* Email/Phone Content */}
        {activeTab === 'email' ? (
          <div className="flex flex-col gap-3 animate-in fade-in duration-300">
             <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block ml-1">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  <input 
                    type="email" 
                    placeholder="example@email.com" 
                    className="w-full bg-white border border-black/10 rounded-xl py-3.5 pl-12 pr-4 text-[15px] font-medium text-[#1A1A1A] outline-none focus:border-orange-500 transition-all shadow-sm"
                  />
                </div>
             </div>
             <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  <input 
                    type="password" 
                    placeholder="8+ characters" 
                    className="w-full bg-white border border-black/10 rounded-xl py-3.5 pl-12 pr-4 text-[15px] font-medium text-[#1A1A1A] outline-none focus:border-orange-500 transition-all shadow-sm"
                  />
                </div>
             </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 animate-in slide-in-from-right duration-300">
             <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 block ml-1">Mobile number</label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                     <span className="text-base">🇦🇪</span>
                     <span className="text-[15px] font-bold text-gray-500">+971</span>
                     <div className="w-px h-5 bg-black/10"></div>
                  </div>
                  <input 
                    type="tel" 
                    placeholder="50 123 4567" 
                    className="w-full bg-white border border-black/10 rounded-xl py-3.5 pl-[100px] pr-4 text-[15px] font-medium text-[#1A1A1A] outline-none focus:border-orange-500 transition-all shadow-sm"
                  />
                </div>
             </div>
          </div>
        )}

        {/* CTA Button */}
        <button 
          onClick={() => setScreen('home')}
          className="w-full bg-[#FF6B00] text-white rounded-2xl p-[14px] flex items-center justify-between transition-transform active:scale-[0.98] shadow-xl shadow-orange-500/30 mt-2"
        >
          <div className="w-7 h-7"></div>
          <span className="text-[15px] font-black">Create Mizan Account</span>
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <ArrowRight className="w-5 h-5 text-white" />
          </div>
        </button>

        {/* Footer */}
        <p className="text-[10px] text-gray-400 text-center px-4 leading-relaxed mt-1">
          By creating an account you agree to our 
          <span className="text-[#FF6B00] font-bold mx-1">Terms</span> 
          and 
          <span className="text-[#FF6B00] font-bold mx-1">Privacy Policy</span>
        </p>

        <div className="flex items-center justify-center gap-1.5 mt-2">
          <span className="text-sm text-gray-400 font-medium">Already have an account?</span>
          <button className="text-sm font-extrabold text-[#FF6B00]" onClick={() => setScreen('home')}>Log in</button>
        </div>
      </div>

      <div className="mt-8 mb-6 flex justify-center">
        <div className="w-1/3 h-1.5 bg-black/10 rounded-full"></div>
      </div>
    </div>
  );
};

export default SignupScreen;
