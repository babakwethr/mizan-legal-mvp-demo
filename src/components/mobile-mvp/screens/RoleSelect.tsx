"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { User, Gavel, ArrowRight, ShieldCheck, Globe } from 'lucide-react';
import { ScreenProps, UserRole } from '../types';
import { Card, Badge } from '../Shared';

export default function RoleSelect({ setScreen, setRole }: ScreenProps) {
  const roles = [
    { 
      id: 'consumer' as UserRole, 
      icon: User, 
      title: 'Individual Resident', 
      desc: 'Legal help, gov. apps, and court cases.', 
      color: 'brand-orange',
      badge: 'B2C' 
    },
    { 
      id: 'firm' as UserRole, 
      icon: Gavel, 
      title: 'Law Firm / PRO', 
      desc: 'Lead generation and case automation.', 
      color: 'brand-dark',
      badge: 'B2B' 
    }
  ];

  const handleRoleSelect = (roleId: UserRole) => {
    if (setRole) setRole(roleId);
    setScreen('signup'); // Go to signup after role selection
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-brand-bg pt-8 -mx-4 px-8"
    >
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-orange rounded-xl flex items-center justify-center text-white shadow-xl rotate-6">
            <span className="font-black italic text-xl">M</span>
          </div>
          <span className="text-sm font-black uppercase tracking-tighter">Mizan Demo</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <Globe size={14} className="text-gray-400" />
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-[0.9] mb-4">
          Experience <br />
          <span className="mizan-text-gradient">The Future</span>
        </h2>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed max-w-[240px]">
          Who are you? Selection adapts the UI for your specific legal journey.
        </p>
      </div>

      <div className="space-y-4">
        {roles.map((role) => (
          <Card 
            key={role.id}
            onClick={() => handleRoleSelect(role.id)}
            className="flex flex-col gap-4 p-6 border-2 border-transparent hover:border-brand-orange transition-all group"
          >
            <div className="flex items-center justify-between">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg bg-${role.color === 'brand-orange' ? 'brand-orange/5' : 'gray-900'} text-${role.color === 'brand-orange' ? 'brand-orange' : 'white'}`}>
                <role.icon size={24} strokeWidth={2.5} />
              </div>
              <Badge variant={role.id === 'consumer' ? 'orange' : 'default'}>{role.badge}</Badge>
            </div>
            <div>
              <h3 className="text-lg font-black uppercase italic tracking-tighter leading-tight mb-1">{role.title}</h3>
              <p className="text-xs font-bold text-gray-500 leading-snug">{role.desc}</p>
            </div>
            <div className="flex items-center gap-2 mt-2 text-[10px] font-black uppercase text-brand-orange tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              Get Started <ArrowRight size={12} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex items-center gap-3 bg-white/50 p-4 rounded-3xl border border-white">
        <div className="w-8 h-8 rounded-full bg-brand-success/10 flex items-center justify-center text-brand-success shrink-0">
          <ShieldCheck size={18} />
        </div>
        <p className="text-[10px] font-bold text-gray-500 leading-tight">
          Mizan AI follows UAE legal standards and ensures data encryption.
        </p>
      </div>
    </motion.div>
  );
}
