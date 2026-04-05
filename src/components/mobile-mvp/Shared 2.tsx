"use client";

import React from 'react';
import { cn } from "@/lib/utils";
import { Home, MessageSquare, Briefcase, Scale, User, LucideIcon } from 'lucide-react';
import { ScreenID } from './types';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  noHover?: boolean;
}

export const Card = ({ children, className, onClick, noHover }: CardProps) => (
  <div 
    onClick={onClick}
    className={cn(
      "bg-white rounded-2xl p-4 border border-gray-100 mb-3",
      onClick && !noHover && "cursor-pointer hover:shadow-md transition-all active:scale-[0.98]",
      className
    )}
  >
    {children}
  </div>
);

export const Badge = ({ children, className, variant = 'default' }: { 
  children: React.ReactNode; 
  className?: string;
  variant?: 'default' | 'orange' | 'purple' | 'danger' | 'success' | 'info' | 'blue';
}) => {
  const variants = {
    default: "bg-gray-100 text-gray-500",
    orange: "bg-brand-orange/10 text-brand-orange border border-brand-orange/20",
    purple: "bg-brand-purple/10 text-brand-purple border border-brand-purple/20",
    danger: "bg-brand-danger/10 text-brand-danger border border-brand-danger/20",
    success: "bg-brand-success/10 text-brand-success border border-brand-success/20",
    info: "bg-brand-info/10 text-brand-info border border-brand-info/20",
    blue: "bg-blue-100 text-blue-600 border border-blue-200",
  };
  
  return (
    <span className={cn(
      "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full flex items-center justify-center whitespace-nowrap",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export const ScreenHeader = ({ title, sub, onBack, rightContent, titleClassName }: { 
  title: string; 
  sub?: string; 
  onBack?: () => void;
  rightContent?: React.ReactNode;
  titleClassName?: string;
}) => (
  <div className="flex items-center justify-between py-6 mb-2 sticky top-0 bg-brand-bg/80 backdrop-blur-md z-40 px-5">
    <div className="flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} className="p-1 rounded-full hover:bg-gray-200">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
      )}
      <div>
        <h3 className={cn("text-2xl font-black tracking-tighter uppercase italic line-height-[1.1]", titleClassName)}>{title}</h3>
        {sub && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{sub}</p>}
      </div>
    </div>
    {rightContent}
  </div>
);

export const TabBar = ({ activeScreen, setScreen }: { 
  activeScreen?: ScreenID; 
  setScreen: (s: ScreenID) => void;
}) => {
  const tabs: { id: ScreenID; label: string; icon: LucideIcon }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'cases', label: 'Cases', icon: Scale },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="h-[84px] bg-white border-t border-gray-100 flex items-start justify-around pt-3 pb-8 px-2 flex-shrink-0">
      {tabs.map((tab) => {
        const isActive = activeScreen === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => setScreen(tab.id)}
            className="flex flex-col items-center gap-1 w-12"
          >
            <Icon 
              size={22} 
              className={cn(isActive ? "text-brand-orange" : "text-gray-300")} 
              fill={isActive ? "currentColor" : "none"}
            />
            <span className={cn(
              "text-[9px] font-black uppercase tracking-tight",
              isActive ? "text-brand-orange" : "text-gray-300"
            )}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export const GovServiceItem = ({ title, authority, category, price, icon: Icon, onClick }: any) => (
  <div 
    onClick={onClick}
    className="flex items-center gap-4 py-4 border-b border-gray-50 cursor-pointer active:opacity-70"
  >
    <div className={cn(
      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-inner",
      category === 'Visa' ? "bg-blue-50 text-blue-500" : 
      category === 'Housing' ? "bg-green-50 text-green-500" :
      category === 'Employment' ? "bg-amber-50 text-amber-500" :
      "bg-purple-50 text-purple-500"
    )}>
      <Icon size={24} />
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-black text-gray-900 leading-tight">{title}</h4>
      <p className="text-[10px] font-medium text-gray-400 mt-0.5 uppercase tracking-wide">{authority} · {category}</p>
    </div>
    <div className="text-right">
      <p className="text-xs font-black text-brand-orange italic">{price}</p>
    </div>
  </div>
);
