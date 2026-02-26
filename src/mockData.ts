import { UsageSession, AppCategory } from './types';
import { subHours, subMinutes, startOfDay } from 'date-fns';

const categories: Record<string, AppCategory> = {
  'WeChat': 'Social',
  'TikTok': 'Social',
  'Instagram': 'Social',
  'Slack': 'Productivity',
  'VS Code': 'Productivity',
  'YouTube': 'Entertainment',
  'Netflix': 'Entertainment',
  'Genshin Impact': 'Gaming',
  'Settings': 'System',
  'Health': 'Health',
};

export const generateMockSessions = (date: Date = new Date()): UsageSession[] => {
  const sessions: UsageSession[] = [];
  const dayStart = startOfDay(date);
  
  // Morning
  sessions.push({
    id: '1',
    appName: 'WeChat',
    packageName: 'com.tencent.mm',
    startTime: new Date(dayStart.getTime() + 8 * 60 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 8 * 60 * 60 * 1000 + 15 * 60 * 1000),
    durationMinutes: 15,
    category: 'Social',
  });

  sessions.push({
    id: '2',
    appName: 'Slack',
    packageName: 'com.slack',
    startTime: new Date(dayStart.getTime() + 9 * 60 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 12 * 60 * 60 * 1000),
    durationMinutes: 180,
    category: 'Productivity',
  });

  sessions.push({
    id: '3',
    appName: 'TikTok',
    packageName: 'com.ss.android.ugc.aweme',
    startTime: new Date(dayStart.getTime() + 12 * 60 * 60 * 1000 + 30 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 13 * 60 * 60 * 1000 + 15 * 60 * 1000),
    durationMinutes: 45,
    category: 'Social',
  });

  sessions.push({
    id: '4',
    appName: 'VS Code',
    packageName: 'com.microsoft.vscode',
    startTime: new Date(dayStart.getTime() + 14 * 60 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 17 * 60 * 60 * 1000 + 30 * 60 * 1000),
    durationMinutes: 210,
    category: 'Productivity',
  });

  sessions.push({
    id: '5',
    appName: 'YouTube',
    packageName: 'com.google.android.youtube',
    startTime: new Date(dayStart.getTime() + 19 * 60 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 21 * 60 * 60 * 1000),
    durationMinutes: 120,
    category: 'Entertainment',
  });

  sessions.push({
    id: '6',
    appName: 'Genshin Impact',
    packageName: 'com.miHoYo.GenshinImpact',
    startTime: new Date(dayStart.getTime() + 21 * 60 * 60 * 1000 + 30 * 60 * 1000),
    endTime: new Date(dayStart.getTime() + 23 * 60 * 60 * 1000),
    durationMinutes: 90,
    category: 'Gaming',
  });

  return sessions;
};
