import React from 'react';
import { cn } from "@/lib/utils";
import { ChevronLeft } from 'lucide-react';
import { ScreenProps, ScreenID } from './types';

export const Card = ({ children, className, onClick }: { children: React.ReactNode; className?: string, onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={cn("bg-white rounded-2xl p-4 shadow-sm border border-gray-50 mb-3 cursor-pointer hover:shadow-md transition-all active:scale-[0.98]", className)}
  >
    {children}
  </div>
);

export const TabBar = ({ activeScreen, setScreen }: { activeScreen: ScreenID; setScreen: (s: ScreenID) => void }) => {
  const tabs: { id: ScreenID; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'chat', label: 'Chat', icon: '💬' },
    { id: 'services', label: 'Services', icon: '🛠️' },
    { id: 'cases', label: 'My Cases', icon: '📁' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-lg border-t border-black/5 px-6 py-4 flex justify-between items-center rounded-t-[2.5rem] shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setScreen(tab.id)}
          className="flex flex-col items-center gap-1 relative"
        >
          <span className={cn("text-xl transition-all duration-300", activeScreen === tab.id ? "scale-110 -translate-y-1" : "opacity-40 grayscale")}>
            {tab.icon}
          </span>
          <span className={cn("text-[10px] font-black uppercase tracking-tighter italic", activeScreen === tab.id ? "text-brand-orange" : "text-black/20")}>
            {tab.label}
          </span>
          {activeScreen === tab.id && (
            <div className="absolute -bottom-2 w-1 h-1 bg-brand-orange rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
};

export const Badge = ({ children, variant = 'default', className }: { children: React.ReactNode; variant?: 'default' | 'orange' | 'purple' | 'success'; className?: string }) => {
  const variants = {
    default: "bg-gray-100 text-gray-500",
    orange: "bg-orange-100 text-orange-600",
    purple: "bg-purple-100 text-purple-600",
    success: "bg-green-100 text-green-600"
  };
  return (
    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest", variants[variant], className)}>
      {children}
    </span>
  );
};

export const ScreenHeader = ({ title, onBack, rightElement }: { title: string; onBack?: () => void; rightElement?: React.ReactNode }) => (
  <div className="flex items-center justify-between mb-6">
    <div className="flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} className="w-9 h-9 rounded-xl bg-white border border-black/5 flex items-center justify-center text-gray-400 active:scale-90 transition-transform">
          <ChevronLeft size={20} />
        </button>
      )}
      <h2 className="text-xl font-black italic tracking-tighter uppercase">{title}</h2>
    </div>
    {rightElement}
  </div>
);
