export type AppCategory = 'Social' | 'Productivity' | 'Entertainment' | 'Gaming' | 'System' | 'Health';

export interface UsageSession {
  id: string;
  appName: string;
  packageName: string;
  startTime: Date;
  endTime: Date;
  durationMinutes: number;
  category: AppCategory;
  icon?: string;
}

export interface UserProfile {
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  interests: string[];
  lifeExpectancy: number; // in years
}

export interface OutdoorPlace {
  name: string;
  type: string;
  distance: string;
  url: string;
}

export interface BucketItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}
