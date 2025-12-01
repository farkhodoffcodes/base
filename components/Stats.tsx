import React from 'react';
import { GlassCard } from './GlassCard';

export const Stats: React.FC = () => {
  return (
    <div className="pt-10 pb-20 px-6 md:px-12 animate-fade-in-up">
      <div className="max-w-5xl mx-auto">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
           <div className="relative">
             <div className="w-32 h-32 rounded-full border-4 border-brand-lime overflow-hidden shadow-2xl">
                <img src="https://picsum.photos/seed/user123/400/400" alt="My Avatar" className="w-full h-full object-cover" />
             </div>
             <div className="absolute bottom-0 right-0 bg-brand-lime text-brand-blue font-bold px-3 py-1 rounded-full text-sm border-2 border-brand-blue">
                Lvl 42
             </div>
           </div>
           
           <div className="text-center md:text-left">
             <h2 className="text-4xl font-black text-white mb-2">cryptoking.eth</h2>
             <div className="flex flex-wrap justify-center md:justify-start gap-3">
               <span className="bg-white/10 px-3 py-1 rounded-lg text-sm text-white/80">Joined May 2024</span>
               <span className="bg-brand-lime/20 text-brand-lime px-3 py-1 rounded-lg text-sm font-bold">OG Member</span>
             </div>
           </div>

           <div className="md:ml-auto">
             <button className="bg-white text-brand-blue font-bold px-6 py-2 rounded-full hover:bg-gray-100 transition-colors">
                Edit Profile
             </button>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
           <div className="bg-brand-blue border border-white/20 p-6 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" /></svg>
              </div>
              <p className="text-white/60 text-sm font-medium uppercase mb-1">Total Earnings</p>
              <h3 className="text-4xl font-black text-white">4,293 <span className="text-lg text-brand-lime">$CLUB</span></h3>
           </div>

           <div className="bg-white/5 border border-white/20 p-6 rounded-3xl">
              <p className="text-white/60 text-sm font-medium uppercase mb-1">Rank</p>
              <h3 className="text-4xl font-black text-white">#138</h3>
              <p className="text-xs text-brand-lime mt-2">Top 5% of users</p>
           </div>

           <div className="bg-white/5 border border-white/20 p-6 rounded-3xl">
              <p className="text-white/60 text-sm font-medium uppercase mb-1">Referrals</p>
              <h3 className="text-4xl font-black text-white">24</h3>
              <p className="text-xs text-white/40 mt-2">+3 this week</p>
           </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
           <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
             Recent Activity
             <div className="h-2 w-2 rounded-full bg-brand-lime animate-pulse"></div>
           </h3>
           
           <div className="space-y-4">
              {[1,2,3].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-brand-lime/20 flex items-center justify-center text-brand-lime font-bold text-lg">
                        {i % 2 === 0 ? '↓' : '↑'}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm">{i % 2 === 0 ? 'Received Airdrop' : 'Staked Tokens'}</p>
                        <p className="text-xs text-white/40">2 hours ago</p>
                      </div>
                   </div>
                   <div className="font-mono font-bold text-white">
                      {i % 2 === 0 ? '+' : '-'} 500 $CLUB
                   </div>
                </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};