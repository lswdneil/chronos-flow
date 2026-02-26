import React, { useState } from 'react';
import { UserProfile } from '../types';
import { motion } from 'motion/react';
import { User, Heart, Calendar } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    age: 25,
    gender: 'Male',
    interests: [],
    lifeExpectancy: 80
  });

  const interestsList = ['运动', '阅读', '旅行', '摄影', '美食', '科技', '艺术', '音乐'];

  const toggleInterest = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#2a2a2d] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-md w-full space-y-16"
      >
        <div className="text-center space-y-6">
          <div className="w-16 h-16 border border-zinc-800/50 bg-zinc-800/20 flex items-center justify-center mx-auto mb-8">
            <User className="w-8 h-8 text-zinc-700" />
          </div>
          <h1 className="text-4xl font-display font-extralight text-zinc-500 uppercase tracking-[0.4em]">Chronos</h1>
          <p className="text-zinc-600 text-[9px] uppercase tracking-[0.3em] font-bold">在迷雾中寻找微光</p>
        </div>

        <div className="space-y-10">
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div>
                <label className="block text-[9px] font-bold text-zinc-700 uppercase tracking-widest mb-4">Age</label>
                <input 
                  type="number" 
                  value={profile.age}
                  onChange={e => setProfile({...profile, age: parseInt(e.target.value)})}
                  className="w-full p-4 bg-zinc-800/20 border border-zinc-800/50 rounded-none focus:border-[#a3715e]/50 outline-none text-zinc-500 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-[9px] font-bold text-zinc-700 uppercase tracking-widest mb-4">Gender</label>
                <div className="grid grid-cols-3 gap-4">
                  {(['Male', 'Female', 'Other'] as const).map(g => (
                    <button
                      key={g}
                      onClick={() => setProfile({...profile, gender: g})}
                      className={`p-3 border text-[9px] font-bold uppercase tracking-widest transition-all ${profile.gender === g ? 'bg-zinc-800/50 text-zinc-400 border-zinc-700' : 'bg-transparent text-zinc-700 border-zinc-800/50'}`}
                    >
                      {g === 'Male' ? 'M' : g === 'Female' ? 'F' : 'O'}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 border border-zinc-800 text-zinc-600 hover:text-zinc-400 hover:bg-zinc-800/20 transition-all text-[9px] uppercase tracking-[0.3em] font-bold"
              >
                Next
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <label className="block text-[9px] font-bold text-zinc-700 uppercase tracking-widest mb-4">Interests</label>
              <div className="grid grid-cols-2 gap-4">
                {interestsList.map(interest => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`p-3 border text-[9px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 active:scale-95 ${profile.interests.includes(interest) ? 'bg-[#b87b66]/20 text-[#b87b66] border-[#b87b66]/50 active:bg-[#f97316]/30 active:text-[#f97316]' : 'bg-transparent text-zinc-700 border-zinc-800/50'}`}
                  >
                    <Heart className={`w-3 h-3 ${profile.interests.includes(interest) ? 'fill-current text-[#b87b66]' : ''}`} />
                    {interest}
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 border border-zinc-800 text-zinc-700 text-[9px] uppercase tracking-widest font-bold active:bg-zinc-800/20"
                >
                  Back
                </button>
                <button 
                  onClick={() => onComplete(profile)}
                  className="flex-[2] py-4 border border-zinc-800 text-[#b87b66] hover:text-[#b87b66] hover:bg-zinc-800/20 active:bg-[#f97316]/10 active:text-[#f97316] active:border-[#f97316]/50 transition-all text-[9px] uppercase tracking-[0.3em] font-bold"
                >
                  Begin
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
