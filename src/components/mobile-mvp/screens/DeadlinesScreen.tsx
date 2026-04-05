import React from 'react';
import { 
  Calendar, 
  FileCheck, 
  Clock, 
  AlertTriangle, 
  ChevronRight, 
  Shield, 
  Plus,
  Lock,
  Download
} from 'lucide-react';
import { ScreenProps } from '../types';
import { Card, Badge, TabBar } from '../Shared';
import { motion } from 'framer-motion';

const DeadlineCard = ({ 
  title, 
  date, 
  daysLeft, 
  type, 
  status = 'pending' 
}: { 
  title: string, 
  date: string, 
  daysLeft: number, 
  type: string, 
  status?: 'pending' | 'success' | 'warning' 
}) => {
  const isUrgent = daysLeft <= 15;
  const isDanger = daysLeft <= 7;

  return (
    <Card className="flex items-center gap-4 p-4 hover:border-[#FF6B00]/20 transition-all">
      <div className={`w-12 h-12 rounded-linear flex flex-col items-center justify-center shrink-0 ${
        isDanger ? 'bg-red-50 text-red-600' : 
        isUrgent ? 'bg-orange-50 text-[#FF6B00]' : 
        'bg-blue-50 text-blue-600'
      }`}>
        <span className="text-[10px] font-black uppercase tracking-tighter leading-none">{date.split(' ')[0]}</span>
        <span className="text-[18px] font-black tracking-tighter leading-none">{date.split(' ')[1]}</span>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <Badge variant={isDanger ? 'danger' : isUrgent ? 'orange' : 'blue'}>{type}</Badge>
          <span className="text-[10px] font-bold text-black/30 uppercase tracking-wider">{daysLeft} days left</span>
        </div>
        <h3 className="text-[15px] font-black text-[#1C1C1E] tracking-tight truncate">{title}</h3>
      </div>
      
      <ChevronRight size={18} className="text-black/15 shrink-0" />
    </Card>
  );
};

const VaultItem = ({ 
  title, 
  size, 
  date, 
  type 
}: { 
  title: string, 
  size: string, 
  date: string, 
  type: string 
}) => (
  <div className="flex items-center gap-3 p-3 bg-white hover:bg-black/[0.02] cursor-pointer transition-colors border-b border-black/[0.03] last:border-b-0">
    <div className="w-[40px] h-[40px] rounded-[10px] bg-[#EEF2FF] flex items-center justify-center shrink-0">
      <FileCheck size={20} color="#1A56DB" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-[14px] font-bold text-[#1C1C1E] tracking-tight truncate">{title}</h4>
      <div className="text-[11px] text-black/35 font-medium">{type} · {size} · {date}</div>
    </div>
    <div className="w-[32px] h-[32px] rounded-full flex items-center justify-center text-black/20 hover:text-black/40">
      <Download size={16} />
    </div>
  </div>
);

export default function DeadlinesScreen(props: ScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      <div className="pt-14 pb-4 px-6 bg-white shrink-0 border-b border-black/5">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[24px] font-black text-[#1C1C1E] tracking-tighter">My Deadlines</h1>
          <button className="w-10 h-10 rounded-full bg-[#1C1C1E] text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform">
            <Plus size={22} strokeWidth={3} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {['Active', 'Upcoming', 'Completed', 'History'].map((tab, i) => (
            <button 
              key={tab} 
              className={`px-4 py-2 rounded-full text-[12px] font-black transition-all whitespace-nowrap ${
                i === 0 ? 'bg-[#FF6B00] text-white shadow-md' : 'bg-[#E8E8ED] text-black/40 hover:bg-[#E0E0E5]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4.5 py-4 space-y-6 pb-24 no-scrollbar">
        {/* Alerts Section */}
        <div className="bg-red-50 border border-red-100 rounded-[16px] p-4 flex gap-3">
          <div className="w-10 h-10 rounded-linear bg-red-100 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-red-600" />
          </div>
          <div>
            <h3 className="text-[14px] font-black text-red-900 tracking-tight">Visa renewal overdue</h3>
            <p className="text-[12px] text-red-700/80 leading-snug mt-0.5">Your visa expires in 4 days. Renew now to avoid fines.</p>
            <button className="mt-2 text-[11px] font-black text-red-600 uppercase tracking-wider bg-white px-3 py-1.5 rounded-full shadow-sm">Renew Now ›</button>
          </div>
        </div>

        {/* Deadlines List */}
        <section className="space-y-3">
          <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30 px-0.5">Next 30 Days</div>
          <div className="space-y-2.5">
            <DeadlineCard 
              title="Emirates ID Renewal" 
              date="MAR 28" 
              daysLeft={12} 
              type="ID Card" 
              status="warning"
            />
            <DeadlineCard 
              title="Work Permit Application" 
              date="APR 05" 
              daysLeft={21} 
              type="Employment" 
              status="pending"
            />
          </div>
        </section>

        {/* Document Vault */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <div className="text-[10px] font-bold tracking-[.1em] uppercase text-black/30">Document Vault</div>
            <div className="flex items-center gap-1 text-[10px] font-black text-[#FF6B00] uppercase tracking-wider">
               <Lock size={10} /> Secure
            </div>
          </div>
          <div className="bg-white rounded-[16px] overflow-hidden shadow-sm border border-black/[0.03]">
            <VaultItem 
              title="E-Visa Copy_Final.pdf" 
              size="2.4 MB" 
              date="Jan 12 2024" 
              type="Visa"
            />
            <VaultItem 
              title="Passport_Scan_Sarah.jpg" 
              size="4.1 MB" 
              date="Dec 05 2023" 
              type="Travel"
            />
            <VaultItem 
              title="Employment_Contract.pdf" 
              size="1.8 MB" 
              date="Feb 20 2024" 
              type="Official"
            />
          </div>
          <button className="w-full py-3.5 rounded-[14px] border-2 border-dashed border-black/10 text-black/30 text-[13px] font-bold hover:border-[#FF6B00]/30 hover:text-[#FF6B00] transition-all">
            + Upload Document
          </button>
        </section>
      </div>

      <TabBar {...props} />
    </div>
  );
};
