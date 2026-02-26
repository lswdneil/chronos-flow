import React, { useState, useEffect } from 'react';
import { TimeFlow } from './components/TimeFlow';
import { StatsGrid } from './components/StatsGrid';
import { AIInsights } from './components/AIInsights';
import { LifeProgress } from './components/LifeProgress';
import { OutdoorRecommender } from './components/OutdoorRecommender';
import { Onboarding } from './components/Onboarding';
import { BucketList } from './components/BucketList';
import { generateMockSessions } from './mockData';
import { UsageSession, UserProfile } from './types';
import { analyzeUsage } from './services/gemini';
import { Smartphone, RefreshCw, LayoutDashboard, History, Settings as SettingsIcon, Info, BellRing, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [sessions, setSessions] = useState<UsageSession[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [activeTab, setActiveTab] = useState<'flow' | 'stats'>('flow');
  const [isConnecting, setIsConnecting] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [showReminder, setShowReminder] = useState<string | null>(null);

  // Load profile from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('chronos_profile');
    if (saved) setUserProfile(JSON.parse(saved));
  }, []);

  const handleOnboarding = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('chronos_profile', JSON.stringify(profile));
  };

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      const mockSessions = generateMockSessions();
      setSessions(mockSessions);
      setIsConnecting(false);
      triggerAnalysis(mockSessions);
      checkRestReminders(mockSessions);
    }, 1500);
  };

  const checkRestReminders = (data: UsageSession[]) => {
    const longSession = data.find(s => s.durationMinutes > 120);
    if (longSession) {
      setShowReminder(longSession.appName);
    }
  };

  const triggerAnalysis = async (data: UsageSession[]) => {
    setLoadingAnalysis(true);
    const result = await analyzeUsage(data);
    setAnalysis(result);
    setLoadingAnalysis(false);
  };

  if (!userProfile) {
    return <Onboarding onComplete={handleOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-[#2a2a2d] text-zinc-400 selection:bg-zinc-700/30">
      {/* Rest Reminder Overlay */}
      <AnimatePresence>
        {showReminder && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] w-full max-w-md px-6"
          >
            <div className="bg-red-600 text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">休息提醒</h4>
                  <p className="text-xs opacity-90">您使用 {showReminder} 已超过 2 小时，请休息一下。</p>
                </div>
              </div>
              <button onClick={() => setShowReminder(null)} className="p-1 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-zinc-900/40 backdrop-blur-xl border-b border-zinc-800/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#b87b66]/60 rounded flex items-center justify-center transition-colors active:bg-[#f97316]">
            <Smartphone className="w-5 h-5 text-zinc-200" />
          </div>
          <span className="font-display font-extralight text-xl tracking-[0.3em] text-zinc-400/80 uppercase">Chronos</span>
        </div>

        <div className="flex items-center gap-10">
          <button 
            onClick={() => setActiveTab('flow')}
            className={`text-[9px] uppercase tracking-[0.25em] font-bold transition-all active:text-[#f97316] ${activeTab === 'flow' ? 'text-[#b87b66] border-b border-[#b87b66]/50' : 'text-zinc-600 hover:text-zinc-400'}`}
          >
            Flow
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`text-[9px] uppercase tracking-[0.25em] font-bold transition-all active:text-[#f97316] ${activeTab === 'stats' ? 'text-[#b87b66] border-b border-[#b87b66]/50' : 'text-zinc-600 hover:text-zinc-400'}`}
          >
            Stats
          </button>
          <button 
            onClick={handleConnect}
            disabled={isConnecting}
            className="px-4 py-1.5 border border-zinc-800 text-zinc-500 rounded-none text-[9px] font-bold uppercase tracking-widest hover:bg-zinc-800/50 active:border-[#f97316] active:text-[#f97316] transition-all flex items-center gap-2 disabled:opacity-30"
          >
            {isConnecting ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Smartphone className="w-3 h-3" />}
            {sessions.length > 0 ? 'Sync' : 'Connect'}
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-12 max-w-7xl mx-auto px-6">
        {sessions.length === 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            <div className="space-y-12">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-16 h-16 border border-zinc-800 flex items-center justify-center"
              >
                <Smartphone className="w-8 h-8 text-zinc-600" />
              </motion.div>
              <h1 className="text-6xl md:text-8xl font-display font-extralight leading-none text-zinc-500/80 tracking-tighter">
                朦胧的 <br /> <span className="text-[#b87b66]/80 italic">微光</span>
              </h1>
              <p className="text-zinc-600 max-w-md text-xs leading-relaxed font-light tracking-wide">
                你好，{userProfile.gender === 'Male' ? '先生' : '女士'}。人生如雾，懵懂而行。在那片模糊的远方，总有一抹橘红，在静默中等待您的选择。
              </p>
              <div className="flex items-center gap-6 pt-4">
                <button 
                  onClick={handleConnect}
                  className="px-10 py-4 border border-zinc-800 text-zinc-500 hover:bg-zinc-800/30 active:border-[#f97316] active:text-[#f97316] transition-all text-[10px] uppercase tracking-[0.3em] font-bold"
                >
                  寻找微光
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <LifeProgress user={userProfile} />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Main Flow/Stats */}
            <div className="lg:col-span-2 space-y-12">
              <AIInsights analysis={analysis} loading={loadingAnalysis} />

              <div className="space-y-8">
                <div className="flex items-center justify-between px-2">
                  <h2 className="text-xl font-display font-extralight text-zinc-500 uppercase tracking-[0.3em]">
                    {activeTab === 'flow' ? 'Flow' : 'Stats'}
                  </h2>
                  <div className="flex border border-zinc-800/50 p-1">
                    <button 
                      onClick={() => setActiveTab('flow')}
                      className={`px-4 py-1 rounded-none text-[9px] font-bold uppercase tracking-widest transition-all active:text-[#f97316] ${activeTab === 'flow' ? 'bg-zinc-800/50 text-[#b87b66]' : 'text-zinc-600'}`}
                    >
                      Flow
                    </button>
                    <button 
                      onClick={() => setActiveTab('stats')}
                      className={`px-4 py-1 rounded-none text-[9px] font-bold uppercase tracking-widest transition-all active:text-[#f97316] ${activeTab === 'stats' ? 'bg-zinc-800/50 text-[#b87b66]' : 'text-zinc-600'}`}
                    >
                      Stats
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'flow' ? (
                    <motion.div
                      key="flow"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="glass-card rounded-3xl overflow-hidden"
                    >
                      <TimeFlow sessions={sessions} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="stats"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <StatsGrid sessions={sessions} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Column: Life & Recommendations */}
            <div className="space-y-8">
              <LifeProgress user={userProfile} />
              <BucketList />
              <OutdoorRecommender />
              
              <div className="glass-card p-6 rounded-none bg-zinc-900 text-zinc-400 border-zinc-800">
                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">个人偏好</h4>
                <div className="flex flex-wrap gap-2">
                  {userProfile.interests.map(i => (
                    <span key={i} className="px-2 py-1 border border-zinc-800 rounded text-[9px] font-bold uppercase tracking-tighter">{i}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">
          Chronos Flow © 2026 • 为数字健康而生
        </p>
      </footer>
    </div>
  );
}
