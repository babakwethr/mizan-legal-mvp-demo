"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ChevronLeft, Scale, ShieldCheck, Globe, MoreVertical } from 'lucide-react';
import { ScreenProps } from '../types';
import { cn } from "@/lib/utils";

interface Message {
  role: 'ai' | 'user';
  text: string;
  source?: string;
}

export default function ConsumerChat({ setScreen }: ScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'Hello! I am Mizan, your UAE Legal Assistant. Ask me anything about labor, visa, or rental laws.', source: 'UAE Decree 33/2008' },
    { role: 'user', text: 'My landlord says I have to move in 3 months because he sold the apartment.' },
    { role: 'ai', text: 'According to UAE Tenancy Law, specifically Law No. 26 of 2007 (Art. 25), selling the property is NOT a valid reason for immediate eviction. The new owner must honor the existing contract. If they want you to vacate for personal use or sale, they must provide a 12-month notice through Notary Public or Registered Post.', source: 'Law 26/2007' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const sendMessage = () => {
    if (!inputValue.trim()) return;
    const newMsg: Message = { role: 'user', text: inputValue };
    setMessages([...messages, newMsg]);
    setInputValue('');
    
    // Simulate AI response
    setTimeout(() => {
        setMessages(prev => [...prev, { 
            role: 'ai', 
            text: "Based on your situation, I recommend filing a case with the RDC if the landlord insists. Would you like me to prepare the legal drafting for your complaint?",
            source: 'DLD Procedure'
        }]);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col h-full bg-white -mx-4 px-4 overflow-hidden"
    >
      {/* Chat Header */}
      <div className="flex items-center justify-between py-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setScreen('home')} className="p-2 rounded-full hover:bg-gray-100">
             <ChevronLeft size={20} />
          </button>
          <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-lg rotate-3">
             <Scale size={18} strokeWidth={2.5} />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase italic tracking-tighter leading-none mb-1">Mizan Legal AI</h3>
            <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-brand-success rounded-full animate-pulse" />
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Online • Verified</p>
            </div>
          </div>
        </div>
        <div className="flex gap-1">
            <Badge variant="orange" className="h-6">EN</Badge>
            <Badge variant="default" className="h-6 opacity-40">AR</Badge>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-6 space-y-6 no-scrollbar">
        {messages.map((msg, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={cn("flex flex-col max-w-[85%]", msg.role === 'user' ? "ml-auto items-end" : "flex-row")}
          >
            <div className={cn(
              "p-4 text-xs font-medium leading-relaxed shadow-sm relative",
              msg.role === 'user' 
                ? "bg-brand-orange text-white rounded-3xl rounded-tr-none" 
                : "bg-brand-bg text-brand-dark rounded-3xl rounded-tl-none border border-gray-200"
            )}>
              {msg.role === 'ai' && (
                <div className="absolute -top-3 left-0 scale-75 opacity-20">
                   <Scale size={32} />
                </div>
              )}
              {msg.text}
              
              {msg.source && (
                 <div className="mt-3 pt-2 border-t border-brand-dark/5 flex items-center justify-between">
                    <div className="flex items-center gap-1 opacity-50">
                        <ShieldCheck size={10} />
                        <span className="text-[9px] font-black uppercase">Statutory Context</span>
                    </div>
                    <span className="text-[9px] font-black uppercase italic tracking-widest text-brand-orange">{msg.source}</span>
                 </div>
              )}
            </div>
          </motion.div>
        ))}
        {/* Typing Indicator */}
        <AnimatePresence>
            {messages[messages.length-1].role === 'user' && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 ml-4"
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-bounce [animation-delay:0.4s]" />
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="py-6 mt-auto bg-white border-t border-gray-50 flex items-center gap-3">
        <div className="flex-1 bg-brand-bg rounded-[1.5rem] p-1.5 flex items-center gap-2 border border-black/5 shadow-inner">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Describe your legal issue..." 
            className="flex-1 bg-transparent text-xs px-3 outline-none font-bold"
          />
          <button 
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className={cn(
                "w-10 h-10 rounded-2xl flex items-center justify-center transition-all shadow-lg active:scale-90",
                inputValue.trim() ? "bg-brand-orange text-white" : "bg-gray-200 text-gray-400"
            )}
          >
            <Send size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Reuse the Badge from Shared or define local if needed, adding here for safety
const Badge = ({ children, className, variant = 'default' }: { 
    children: React.ReactNode; 
    className?: string;
    variant?: 'default' | 'orange' | 'purple' | 'danger' | 'success' | 'info';
  }) => {
    const variants = {
      default: "bg-gray-100 text-gray-500",
      orange: "bg-brand-orange/10 text-brand-orange border border-brand-orange/20",
      purple: "bg-brand-purple/10 text-brand-purple border border-brand-purple/20",
      danger: "bg-brand-danger/10 text-brand-danger border border-brand-danger/20",
      success: "bg-brand-success/10 text-brand-success border border-brand-success/20",
      info: "bg-brand-info/10 text-brand-info border border-brand-info/20",
    };
    
    return (
      <span className={cn(
        "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded flex items-center justify-center whitespace-nowrap",
        variants[variant],
        className
      )}>
        {children}
      </span>
    );
  };
