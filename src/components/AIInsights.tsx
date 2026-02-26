import React from 'react';
import { Sparkles, TrendingUp, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AIInsightsProps {
  analysis: {
    summary: string;
    insights: string[];
    focusScore: number;
  } | null;
  loading: boolean;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="p-8 glass-card rounded-3xl animate-pulse">
        <div className="h-4 bg-white/10 rounded w-1/4 mb-4"></div>
        <div className="h-20 bg-white/10 rounded mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-white/10 rounded w-full"></div>
          <div className="h-4 bg-white/10 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="p-8 glass-card rounded-none space-y-10 border-zinc-800/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#b87b66]/80" />
          <h2 className="text-[10px] font-display font-bold uppercase tracking-[0.3em] text-zinc-500">AI Insights</h2>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] uppercase tracking-widest text-zinc-700 font-bold">Focus</span>
          <span className="text-3xl font-mono font-extralight text-[#b87b66] transition-all active:text-[#f97316] active:scale-110 cursor-default">{analysis.focusScore}</span>
        </div>
      </div>

      <div className="max-w-none">
        <p className="text-zinc-500 leading-relaxed font-light italic border-l border-[#b87b66]/40 pl-6 text-xs">
          "{analysis.summary}"
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {analysis.insights.map((insight, idx) => (
          <div key={idx} className="p-5 border border-zinc-800/30 bg-zinc-900/10 flex gap-4">
            <TrendingUp className="w-3 h-3 text-zinc-700 shrink-0 mt-1" />
            <p className="text-[10px] text-zinc-600 font-light leading-relaxed tracking-tight">{insight}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
