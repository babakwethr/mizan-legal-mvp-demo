"use client";

import React, { useState } from 'react';
import { 
  Scale, 
  MessageSquare, 
  FileText, 
  User, 
  AlertCircle, 
  Calendar, 
  ArrowRight,
  Gavel,
  Globe,
  Plus,
  ChevronLeft,
  CheckCircle2,
  Send,
  MoreVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";
import { MOCK_DATA } from "@/lib/mock";

// --- Components ---

const Card = ({ children, className, onClick }: { children: React.ReactNode; className?: string, onClick?: () => void }) => (
  <div 
    onClick={onClick}
    className={cn("bg-white rounded-2xl p-4 shadow-sm border border-gray-50 mb-3 cursor-pointer hover:shadow-md transition-all active:scale-[0.98]", className)}
  >
    {children}
  </div>
);

import ConsumerHome from './mobile-mvp/screens/ConsumerHome';
import ConsumerChat from './mobile-mvp/screens/ConsumerChat';
import ConsumerServices from './mobile-mvp/screens/ConsumerServices';
import ConsumerSubmit from './mobile-mvp/screens/ConsumerSubmit';
import FirmDashboard from './mobile-mvp/screens/FirmDashboard';
import ProfileScreen from './mobile-mvp/screens/ProfileScreen';
import LandingSplash from './mobile-mvp/screens/LandingSplash';
import RoleSelect from './mobile-mvp/screens/RoleSelect';
import SignupScreen from './mobile-mvp/SignupScreen';
import DeadlinesScreen from './mobile-mvp/screens/DeadlinesScreen';
import CasesScreen from './mobile-mvp/screens/CasesScreen';
import MatchingScreen from './mobile-mvp/screens/MatchingScreen';
import DocExplainerScreen from './mobile-mvp/screens/DocExplainerScreen';
import ScamCheckerScreen from './mobile-mvp/screens/ScamCheckerScreen';
import CostEstimatorScreen from './mobile-mvp/screens/CostEstimatorScreen';
import EmergencyScreen from './mobile-mvp/screens/EmergencyScreen';
import GoldenVisaScreen from './mobile-mvp/screens/GoldenVisaScreen';
import NewsScreen from './mobile-mvp/screens/NewsScreen';
import CommunityQA from './mobile-mvp/screens/CommunityQA';
import CasePassport from './mobile-mvp/screens/CasePassport';
import DocTemplates from './mobile-mvp/screens/DocTemplates';
import { ScreenID, UserRole, ScreenProps } from './mobile-mvp/types';

// --- Main Interface ---

const PhoneFrame = ({ children, role, setScreen, activeScreen }: { 
  children: React.ReactNode; 
  role: UserRole;
  setScreen: (s: ScreenID) => void;
  activeScreen: ScreenID;
}) => (
  <div className="relative mx-auto w-[340px] h-[720px] bg-brand-bg rounded-[3.5rem] border-[12px] border-brand-dark shadow-2xl overflow-hidden ring-4 ring-black/5 ring-inset">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-8 bg-brand-dark rounded-b-3xl z-30" />
    <div className="flex flex-col h-full bg-brand-bg relative">
      <div className="flex-1 overflow-hidden relative">
        {children}
      </div>
      
      <AnimatePresence>
        {role === 'consumer' && !['splash', 'role-select'].includes(activeScreen) && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="absolute bottom-0 left-0 right-0 z-40"
          >
            <TabBar activeScreen={activeScreen} setScreen={setScreen} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </div>
);

import { TabBar } from './mobile-mvp/Shared';

export default function MobileMVP() {
  const [activeRole, setActiveRole] = useState<UserRole>(null);
  const [activeScreen, setActiveScreen] = useState<ScreenID>('splash');

  const screenProps: ScreenProps = {
    setScreen: (id: ScreenID) => setActiveScreen(id),
    setRole: (role: UserRole) => setActiveRole(role),
    activeRole: activeRole,
    activeScreen: activeScreen
  };

  const renderScreen = () => {
    if (activeRole === 'firm') {
      return <FirmDashboard {...screenProps} />;
    }

    switch (activeScreen) {
      case 'splash': return <LandingSplash {...screenProps} />;
      case 'role-select': return <RoleSelect {...screenProps} />;
      case 'signup': return <SignupScreen {...screenProps} />;
      case 'home': return <ConsumerHome {...screenProps} />;
      case 'chat': return <ConsumerChat {...screenProps} />;
      case 'services': return <ConsumerServices {...screenProps} />;
      case 'submit': return <ConsumerSubmit {...screenProps} />;
      case 'profile': return <ProfileScreen {...screenProps} />;
      case 'deadlines': return <DeadlinesScreen {...screenProps} />;
      case 'cases': 
      case 'case-detail': return <CasesScreen {...screenProps} />;
      case 'matching': return <MatchingScreen {...screenProps} />;
      case 'doc-explainer':
      case 'explainer': return <DocExplainerScreen {...screenProps} />;
      case 'scam-checker': return <ScamCheckerScreen {...screenProps} />;
      case 'cost-estimator': return <CostEstimatorScreen {...screenProps} />;
      case 'emergency': return <EmergencyScreen {...screenProps} />;
      case 'golden-visa':
      case 'visa': return <GoldenVisaScreen {...screenProps} />;
      case 'news': return <NewsScreen {...screenProps} />;
      case 'qa':
      case 'community': return <CommunityQA {...screenProps} />;
      case 'passport': return <CasePassport {...screenProps} />;
      case 'templates': return <DocTemplates {...screenProps} />;
      default: return <ConsumerHome {...screenProps} />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans overflow-x-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[120px] -mr-96 -mt-96 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[100px] -ml-72 -mb-72 pointer-events-none" />

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto w-full px-4 pt-16 pb-12 flex flex-col items-center text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-brand-orange/40 rotate-3">
            <Scale size={32} strokeWidth={2.5} />
          </div>
          <div className="text-left">
            <h1 className="text-4xl font-black tracking-tighter uppercase italic leading-none">
              Mizan
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mt-1">ميزان Legal Tech</p>
          </div>
        </motion.div>
        
        <div className="bg-gray-200 p-1.5 rounded-full flex gap-1.5 mb-12 shadow-inner border border-gray-100">
          <button 
            onClick={() => { setActiveRole('consumer'); setActiveScreen('home'); }}
            className={cn(
              "px-10 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all",
              activeRole === 'consumer' ? "bg-white text-brand-dark shadow-xl" : "text-gray-500 hover:text-brand-dark"
            )}
          >
            Consumer
          </button>
          <button 
            onClick={() => { setActiveRole('firm'); setActiveScreen('firm-dashboard'); }}
            className={cn(
              "px-10 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all",
              activeRole === 'firm' ? "bg-brand-dark text-white shadow-xl" : "text-gray-500 hover:text-brand-dark"
            )}
          >
            Law Firm
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 xl:gap-24 items-center px-4 pb-24 relative z-10">
        {/* Mobile Mockup View */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole + activeScreen}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
            >
              <PhoneFrame 
                role={activeRole} 
                setScreen={(id) => setActiveScreen(id)}
                activeScreen={activeScreen}
              >
                {renderScreen()}
              </PhoneFrame>
            </motion.div>
          </AnimatePresence>
          
          {/* Floating UI elements for visual richness */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-24 -left-16 bg-white ios-shadow p-5 rounded-[2rem] max-w-[180px] hidden xl:block border border-gray-50 z-20"
          >
            <div className="w-8 h-8 rounded-full bg-brand-orange/10 flex items-center justify-center mb-3">
               <AlertCircle size={18} className="text-brand-orange" />
            </div>
            <p className="text-[11px] font-black text-brand-orange uppercase tracking-wider mb-1">Mizan Intel</p>
            <p className="text-sm font-bold leading-snug">AI identified 3 red flags in the labor contract.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute bottom-32 -right-16 bg-brand-dark text-white ios-shadow p-5 rounded-[1.5rem] max-w-[200px] hidden xl:block z-20"
          >
            <div className="flex items-center gap-2 mb-3">
               <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
               <p className="text-[11px] font-black text-brand-orange uppercase tracking-wider">Live Status</p>
            </div>
            <p className="text-sm font-bold leading-snug">Dubai Courts: Case #DXB updated to "Pending Verdict"</p>
          </motion.div>
        </div>

        {/* Text Content / Feature Showcase */}
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {activeRole === 'consumer' ? (
                <div className="space-y-10">
                  <div className="space-y-6">
                    <span className="bg-brand-orange/10 text-brand-orange text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest border border-brand-orange/20">
                      B2C • Residents & Tourists
                    </span>
                    <h2 className="text-6xl xl:text-7xl font-black leading-[0.9] tracking-tighter uppercase italic">
                      Legal Power <br />
                      <span className="mizan-text-gradient">In Your Pocket</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-xl leading-relaxed font-medium">
                      Mizan simplifies UAE law. Ask questions in your language, submit government applications, track court cases, and protect your rights with AI.
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      { icon: MessageSquare, title: "AI Multi-lingual Chat", desc: "6 languages supported" },
                      { icon: FileText, title: "One-Tap Submissions", desc: "Visa, Ejari & more" },
                      { icon: AlertCircle, title: "Red Flag Detection", desc: "Instant contract review" },
                      { icon: Scale, title: "Court Case Tracking", desc: "Direct court bridge" }
                    ].map((feat, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0 border border-orange-100">
                          <feat.icon className="text-brand-orange" size={20} strokeWidth={2.5} />
                        </div>
                        <div>
                          <p className="font-black text-gray-900 leading-tight uppercase text-sm tracking-tight">{feat.title}</p>
                          <p className="text-xs font-bold text-gray-400 mt-0.5">{feat.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-6 pt-4">
                    <button className="bg-brand-orange text-white px-10 py-5 rounded-2xl font-black uppercase text-sm italic tracking-widest shadow-2xl shadow-brand-orange/30 hover:scale-105 active:scale-95 transition-all">
                      Launch Demo App
                    </button>
                    <div className="flex flex-col">
                       <div className="flex -space-x-2 mb-1">
                          {[1,2,3,4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="avatar" />
                            </div>
                          ))}
                       </div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Join 12k+ users</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-10">
                  <div className="space-y-6">
                    <span className="bg-brand-dark/10 text-brand-dark text-xs font-black px-4 py-2 rounded-full uppercase tracking-widest border border-brand-dark/20">
                      B2B • Law Firms & PROs
                    </span>
                    <h2 className="text-6xl xl:text-7xl font-black leading-[0.9] tracking-tighter uppercase italic">
                      The Operating <br />
                      <span className="text-brand-dark">System for Law</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-xl leading-relaxed font-medium">
                      Automate your intake, qualify leads with AI, and bridge the gap between your firm and UAE government systems. Scale your practice effortlessly.
                    </p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                    {[
                      { icon: Globe, title: "Gov. Portal API", desc: "Unified dashboard" },
                      { icon: User, title: "AI Client Onboarding", desc: "Automated qualification" },
                      { icon: MessageSquare, title: "WhatsApp Automation", desc: "Follow-ups & reminders" },
                      { icon: Gavel, title: "Verified Court Filing", desc: "Direct legal path" }
                    ].map((feat, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center shrink-0 shadow-lg">
                          <feat.icon className="text-brand-orange" size={20} strokeWidth={2.5} />
                        </div>
                        <div>
                          <p className="font-black text-gray-900 leading-tight uppercase text-sm tracking-tight">{feat.title}</p>
                          <p className="text-xs font-bold text-gray-400 mt-0.5">{feat.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-8 pt-4">
                    <button className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-black uppercase text-sm italic tracking-widest shadow-2xl shadow-black/20 hover:scale-105 active:scale-95 transition-all">
                      Register Your Firm
                    </button>
                    <div className="flex items-center gap-4">
                       <span className="text-xs font-black text-gray-300 uppercase tracking-widest">Growth Plan<br />AED 1,500/mo</span>
                       <div className="h-8 w-[1px] bg-gray-200" />
                       <span className="text-xs font-black text-gray-300 uppercase tracking-widest">Pro Plan<br />AED 4,000/mo</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* Footer / Trust Section */}
      <div className="max-w-7xl mx-auto w-full px-4 py-24 border-t border-gray-100 mt-auto">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Scale size={20} className="text-brand-orange" />
              <span className="font-black uppercase italic tracking-tighter text-xl">Mizan</span>
            </div>
            <p className="text-gray-400 font-bold max-w-sm mb-8">
              Empowering individuals and legal professionals across the UAE with state-of-the-art AI technology and direct government integration.
            </p>
            <div className="flex gap-4">
               <div className="w-8 h-8 rounded-lg bg-gray-200" />
               <div className="w-8 h-8 rounded-lg bg-gray-200" />
               <div className="w-8 h-8 rounded-lg bg-gray-200" />
            </div>
          </div>
          <div>
            <h4 className="font-black uppercase text-xs tracking-widest mb-6">Platform</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li>Consumers</li>
              <li>Law Firms</li>
              <li>Pricing</li>
              <li>Gov. Services</li>
            </ul>
          </div>
          <div>
            <h4 className="font-black uppercase text-xs tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>UAE Law Index</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
