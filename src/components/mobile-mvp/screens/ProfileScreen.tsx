import React from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  FileText, 
  Languages, 
  Clock, 
  Bell, 
  ShieldCheck, 
  HelpCircle, 
  MessageSquare, 
  Lock,
  LogOut,
  ChevronRight,
  Settings
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, TabBar, ScreenHeader } from '../Shared';
import { motion } from 'framer-motion';

const SettingsRow = ({ 
  icon: Icon, 
  label, 
  sub, 
  value, 
  color = "#1A56DB", 
  bgColor = "#EEF2FF",
  showToggle = false,
  toggleOn = false,
  isDanger = false
}: { 
  icon: any, 
  label: string, 
  sub?: string, 
  value?: string, 
  color?: string, 
  bgColor?: string,
  showToggle?: boolean,
  toggleOn?: boolean,
  isDanger?: boolean
}) => (
  <div className={`flex items-center gap-3 p-4 border-b border-black/5 last:border-b-0 cursor-pointer ${isDanger ? 'text-red-600' : ''}`}>
    <div 
      className="w-[34px] h-[34px] rounded-linear flex items-center justify-center shrink-0"
      style={{ backgroundColor: isDanger ? '#FEF2F2' : bgColor }}
    >
      <Icon size={18} color={isDanger ? '#DC2626' : color} />
    </div>
    <div className="flex-1">
      <div className={`text-[14px] font-bold tracking-tight ${isDanger ? 'text-red-600' : 'text-[#1C1C1E]'}`}>{label}</div>
      {sub && <div className="text-[11px] text-black/35 mt-0.5">{sub}</div>}
    </div>
    <div className="flex items-center gap-2 shrink-0">
      {value && <div className="text-[12px] text-black/35 font-semibold">{value}</div>}
      {showToggle ? (
        <div className={`w-11 h-[26px] rounded-full relative transition-colors ${toggleOn ? 'bg-[#FF6B00]' : 'bg-[#E8E8ED]'}`}>
          <div className={`absolute top-0.5 w-[22px] h-[22px] rounded-full bg-white shadow-sm transition-transform ${toggleOn ? 'translate-x-[18px]' : 'translate-x-0.5'}`} />
        </div>
      ) : (
        <ChevronRight size={16} className="text-black/20" />
      )}
    </div>
  </div>
);

export default function ProfileScreen(props: ScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      {/* Profile Hero */}
      <div className="bg-gradient-to-br from-[#1B3A6B] to-[#2563EB] pt-14 pb-6 px-6 rounded-b-[24px] shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[17px] font-black text-white tracking-tight">My Profile</h1>
          <button className="bg-white/15 rounded-full px-3.5 py-1.5 text-[11px] font-bold text-white">Edit ›</button>
        </div>
        
        <div className="flex items-center gap-3.5 mb-4">
          <div className="w-[58px] h-[58px] rounded-full bg-gradient-to-br from-[#FF6B00] to-[#E91E8C] flex items-center justify-center text-[22px] font-black text-white border-[2.5px] border-white/30 shrink-0 shadow-lg">
            S
          </div>
          <div className="flex-1">
            <h2 className="text-[20px] font-black text-white tracking-tighter leading-tight">Sarah Al-Mansouri</h2>
            <div className="text-[11px] text-white/55">Member since Jan 2024 · ID: MZN-4821</div>
            <div className="inline-flex items-center gap-1.5 bg-gradient-to-br from-[#FF6B00] to-[#E91E8C] rounded-full px-3.5 py-1.5 mt-2 shadow-md cursor-pointer hover:scale-105 transition-transform">
              <ShieldCheck size={12} color="white" />
              <span className="text-[11px] font-extrabold text-white">Basic Plan</span>
              <span className="text-[12px] text-white/70">→ Upgrade</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { num: '2', lbl: 'Cases' },
            { num: '8', lbl: 'Submissions' },
            { num: '7', lbl: 'Documents' }
          ].map((stat, i) => (
            <div key={i} className="bg-white/12 rounded-[12px] py-2.5 text-center">
              <div className="text-[20px] font-black text-white tracking-tighter leading-none">{stat.num}</div>
              <div className="text-[9px] font-bold text-white/45 mt-1 uppercase tracking-wider">{stat.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4.5 py-3 space-y-4 pb-24 no-scrollbar">
        {/* Personal Info */}
        <div className="space-y-2">
          <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">Personal Information</div>
          <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-black/[0.03]">
            <SettingsRow icon={User} label="Full Name" sub="Sarah Al-Mansouri" />
            <SettingsRow icon={Mail} label="Email" sub="sarah@email.com" />
            <SettingsRow icon={Phone} label="Phone" sub="+971 50 123 4567" />
            <SettingsRow icon={MapPin} label="Visa type & Emirates" sub="Employment visa · Dubai" />
          </div>
        </div>

        {/* Subscription */}
        <div className="space-y-2">
          <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">Subscription</div>
          <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-black/[0.03]">
            <SettingsRow 
              icon={CreditCard} 
              label="Current plan" 
              sub="Basic · AED 29/month" 
              color="#FF6B00" 
              bgColor="#FFF0E6"
              value="Renews Apr 1"
            />
            <SettingsRow icon={FileText} label="Billing & invoices" sub="Next charge Apr 1, 2025" color="#059669" bgColor="#ECFDF5" />
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-2">
          <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">Preferences</div>
          <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-black/[0.03]">
            <SettingsRow icon={Languages} label="App language" sub="English" value="EN" color="#7C3AED" bgColor="#EDE9FE" />
            <SettingsRow 
              icon={Clock} 
              label="Deadline reminders" 
              sub="30 days · 7 days · 1 day before" 
              color="#FF9500" 
              bgColor="#FFF5E6" 
              showToggle 
              toggleOn 
            />
            <SettingsRow 
              icon={Bell} 
              label="Legal news alerts" 
              sub="Personalized for Employment visa" 
              showToggle 
              toggleOn 
            />
            <SettingsRow 
              icon={Lock} 
              label="Biometric login" 
              sub="Face ID · iPhone 14 Pro" 
              color="#059669" 
              bgColor="#ECFDF5" 
              showToggle 
              toggleOn 
            />
          </div>
        </div>

        {/* Support */}
        <div className="space-y-2">
          <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">Support</div>
          <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-black/[0.03]">
            <SettingsRow icon={HelpCircle} label="Help centre" />
            <SettingsRow icon={MessageSquare} label="Contact support" color="#7C3AED" bgColor="#EDE9FE" />
            <SettingsRow icon={ShieldCheck} label="Privacy policy" color="#059669" bgColor="#ECFDF5" />
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-[14px] overflow-hidden shadow-sm border border-black/[0.03]">
          <SettingsRow icon={LogOut} label="Sign out" isDanger />
        </div>

        <div className="text-center py-4 opacity-30">
          <div className="text-[11px] font-black tracking-tight text-[#1C1C1E]">Mizan ميزان</div>
          <div className="text-[10px] font-medium mt-0.5">Version 1.0.0 · Built in Dubai 🇦🇪</div>
        </div>
      </div>

      <TabBar {...props} />
    </div>
  );
};
