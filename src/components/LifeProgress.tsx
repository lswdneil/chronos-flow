import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile } from '../types';
import { motion } from 'motion/react';
import { Hourglass, Timer, Zap } from 'lucide-react';

interface LifeProgressProps {
  user: UserProfile;
}

export const LifeProgress: React.FC<LifeProgressProps> = ({ user }) => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const totalLifeSeconds = user.lifeExpectancy * 365.25 * 24 * 60 * 60;
  const livedSeconds = user.age * 365.25 * 24 * 60 * 60;
  const remainingSeconds = Math.max(0, totalLifeSeconds - livedSeconds);
  
  // Calculate countdown components
  const days = Math.floor(remainingSeconds / (24 * 3600));
  const hours = Math.floor((remainingSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = Math.floor(remainingSeconds % 60);

  // Fragmented Life Grid (Memento Mori style)
  // Let's represent life in months (80 years * 12 = 960 months)
  const totalMonths = user.lifeExpectancy * 12;
  const livedMonths = user.age * 12;

  const gridDots = useMemo(() => {
    const dots = [];
    for (let i = 0; i < totalMonths; i++) {
      dots.push(i < livedMonths);
    }
    return dots;
  }, [totalMonths, livedMonths]);

  return (
    <div className="glass-card p-8 rounded-none space-y-10 relative overflow-hidden border-zinc-800">
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <Hourglass className="w-4 h-4 text-zinc-500" />
          <h2 className="text-sm font-display font-light uppercase tracking-[0.2em] text-zinc-400">生命余数</h2>
        </div>
        <div className="px-2 py-0.5 border border-zinc-800">
          <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">无声流逝</span>
        </div>
      </div>

      {/* Big Countdown Display */}
      <div className="grid grid-cols-4 gap-4 relative z-10">
        {[
          { label: 'Days', value: days },
          { label: 'Hrs', value: hours },
          { label: 'Min', value: minutes },
          { label: 'Sec', value: seconds }
        ].map((unit, idx) => (
          <div key={idx} className="flex flex-col items-start border-l border-zinc-800 pl-3">
            <motion.span 
              key={unit.value}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl font-mono font-light text-zinc-200"
            >
              {unit.value.toString().padStart(2, '0')}
            </motion.span>
            <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-tighter">{unit.label}</span>
          </div>
        ))}
      </div>

      {/* Fragmented Life Grid */}
      <div className="space-y-4 relative z-10">
        <div className="flex justify-between items-end">
          <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest">孤独的刻度 (月)</span>
          <span className="text-[10px] font-mono text-zinc-500">{Math.round((livedMonths/totalMonths)*100)}% 已成定局</span>
        </div>
        <div className="grid grid-cols-24 gap-1">
          {gridDots.map((isLived, idx) => (
            <div 
              key={idx}
              className={`aspect-square rounded-none transition-all duration-1000 cursor-pointer ${
                isLived 
                  ? 'bg-zinc-800/40 opacity-20 scale-90 blur-[0.5px]' // Faded past
                  : 'bg-[#b87b66]/50 opacity-60 blur-[0.5px] hover:bg-[#f97316] active:scale-110 active:opacity-100 active:blur-none' // Brighter hazy future with active feedback
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-6 text-[9px] font-bold uppercase tracking-widest text-zinc-700 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-[#b87b66]/50 blur-[0.5px]" />
            <span>朦胧的远方</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-zinc-800/40 blur-[0.5px]" />
            <span>懵懂的过去</span>
          </div>
        </div>
      </div>

      <div className="p-5 border border-zinc-800 bg-zinc-900/50 flex items-start gap-4 relative z-10">
        <Zap className="w-4 h-4 text-zinc-700 shrink-0 mt-0.5" />
        <p className="text-[11px] text-zinc-500 leading-relaxed font-light italic">
          人的一生其实是很孤独和无趣的。我们用数字世界的喧嚣掩盖这种底色，但每一秒的流逝都在提醒：终点始终在那里，寂静无声。
        </p>
      </div>
      
      {/* Background decoration */}
      <div className="absolute -right-16 -bottom-16 opacity-[0.02] pointer-events-none text-zinc-100">
        <Timer size={320} />
      </div>
    </div>
  );
};
