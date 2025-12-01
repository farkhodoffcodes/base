import React from 'react';
import { UserStats } from '../types';

interface GlassCardProps extends UserStats {
  className?: string;
  variant?: 'blue' | 'white';
}

export const GlassCard: React.FC<GlassCardProps> = ({ username, points, avatar, className, variant = 'white' }) => {
  const bgClass = variant === 'blue' 
    ? 'bg-brand-blue/80 border-brand-blue/50 text-white' 
    : 'bg-white/10 border-white/20 text-white';

  return (
    <div className={`backdrop-blur-xl border rounded-[2rem] p-4 flex flex-col items-center gap-3 shadow-2xl ${bgClass} ${className}`}>
      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/30 shadow-inner">
        <img src={avatar} alt={username} className="w-full h-full object-cover" />
      </div>
      <div className="text-center">
        <h3 className="font-bold text-lg leading-tight">{username}</h3>
        <p className="text-xs opacity-70 font-medium">{points} points</p>
      </div>
    </div>
  );
};