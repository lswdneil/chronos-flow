import React, { useMemo } from 'react';
import { UsageSession } from '../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TimeFlowProps {
  sessions: UsageSession[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Social: 'bg-zinc-600',
  Productivity: 'bg-zinc-500',
  Entertainment: 'bg-zinc-700',
  Gaming: 'bg-zinc-800',
  System: 'bg-zinc-400',
  Health: 'bg-zinc-300',
};

export const TimeFlow: React.FC<TimeFlowProps> = ({ sessions }) => {
  const sortedSessions = useMemo(() => {
    return [...sessions].sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
  }, [sessions]);

  return (
    <div className="relative py-16 px-4 md:px-8 bg-zinc-900/20">
      {/* Vertical Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-800 -translate-x-1/2 hidden md:block" />

      <div className="space-y-16 relative">
        {sortedSessions.map((session, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <motion.div
              key={session.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "flex flex-col md:flex-row items-center justify-center w-full gap-12",
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              )}
            >
              {/* Content Card */}
              <div className={cn(
                "w-full md:w-[42%] p-8 rounded-none border border-zinc-800/20 bg-zinc-900/10 group transition-all duration-500 hover:bg-zinc-800/20",
                isEven ? "text-right" : "text-left"
              )}>
                <div className={cn(
                  "flex items-center gap-4 mb-4",
                  isEven ? "justify-end" : "justify-start"
                )}>
                  <span className={cn(
                    "px-2 py-0.5 rounded-none text-[8px] font-bold uppercase tracking-[0.2em] text-zinc-500 border border-zinc-800/50",
                  )}>
                    {session.category}
                  </span>
                  <span className="text-[9px] text-zinc-700 font-mono tracking-tighter">
                    {format(session.startTime, 'HH:mm')} — {format(session.endTime, 'HH:mm')}
                  </span>
                </div>
                
                <h3 className="text-lg font-display font-extralight mb-2 text-zinc-400 uppercase tracking-[0.3em] group-hover:text-zinc-300 transition-colors">
                  {session.appName}
                </h3>
                
                <p className="text-zinc-600 text-[10px] font-light italic tracking-tight">
                  消耗了 <span className="text-zinc-500">{session.durationMinutes} 分钟</span> 的寂静
                </p>
              </div>

              {/* Center Dot */}
              <div className="relative z-10 hidden md:block">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-none rotate-45 border border-[#b87b66]/30 bg-[#b87b66]/50 blur-[0.5px] transition-all duration-300 hover:bg-[#f97316] hover:scale-150 active:bg-[#f97316] active:scale-150 active:blur-none cursor-pointer",
                )} />
              </div>

              {/* Spacer for the other side */}
              <div className="hidden md:block w-[42%]" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
