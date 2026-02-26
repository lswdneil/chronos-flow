import React from 'react';
import { UsageSession, AppCategory } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface StatsGridProps {
  sessions: UsageSession[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Social: '#52525b',
  Productivity: '#71717a',
  Entertainment: '#3f3f46',
  Gaming: '#27272a',
  System: '#a1a1aa',
  Health: '#d4d4d8',
};

export const StatsGrid: React.FC<StatsGridProps> = ({ sessions }) => {
  const totalMinutes = sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  
  const categoryData = Object.entries(
    sessions.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + s.durationMinutes;
      return acc;
    }, {} as Record<AppCategory, number>)
  ).map(([name, value]) => ({ name, value }));

  const topApps = Object.entries(
    sessions.reduce((acc, s) => {
      acc[s.appName] = (acc[s.appName] || 0) + s.durationMinutes;
      return acc;
    }, {} as Record<string, number>)
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, duration]) => ({ name, duration }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-4 md:p-12 bg-transparent">
      {/* Total Time Card */}
      <div className="glass-card p-8 rounded-none border-zinc-800/20 flex flex-col justify-center">
        <span className="text-[9px] uppercase tracking-widest text-zinc-700 font-bold mb-4">Total Time</span>
        <div className="flex items-baseline gap-2">
          <span className="text-6xl font-mono font-extralight text-zinc-500/80">{Math.floor(totalMinutes / 60)}</span>
          <span className="text-xl text-zinc-700 font-mono">H</span>
          <span className="text-6xl font-mono font-extralight text-zinc-500/80">{totalMinutes % 60}</span>
          <span className="text-xl text-zinc-700 font-mono">M</span>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="glass-card p-8 rounded-none border-zinc-800/20 h-[280px]">
        <span className="text-[9px] uppercase tracking-widest text-zinc-700 font-bold mb-6 block">Categories</span>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              innerRadius={70}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
              stroke="none"
              opacity={0.6}
            >
              {categoryData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={CATEGORY_COLORS[entry.name as AppCategory]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.8)', border: '1px solid rgba(39, 39, 42, 0.3)', fontSize: '9px', color: '#71717a', borderRadius: '0', backdropFilter: 'blur(8px)' }}
              itemStyle={{ color: '#a1a1aa' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Apps */}
      <div className="glass-card p-8 rounded-none border-zinc-800/20 h-[280px]">
        <span className="text-[9px] uppercase tracking-widest text-zinc-700 font-bold mb-6 block">Top Usage</span>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={topApps} layout="vertical">
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={80} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#52525b', fontSize: 8, fontWeight: 300 }}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.01)' }}
              contentStyle={{ backgroundColor: 'rgba(24, 24, 27, 0.8)', border: '1px solid rgba(39, 39, 42, 0.3)', fontSize: '9px', color: '#71717a', borderRadius: '0', backdropFilter: 'blur(8px)' }}
              itemStyle={{ color: '#a1a1aa' }}
            />
            <Bar 
              dataKey="duration" 
              fill="#b87b66" 
              opacity={0.6} 
              radius={[0, 0, 0, 0]} 
              activeBar={{ fill: '#f97316', opacity: 1 }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
