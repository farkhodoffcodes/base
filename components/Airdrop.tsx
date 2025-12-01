import React, { useState } from 'react';
import { Star, Burst } from './Scribbles';

export const Airdrop: React.FC = () => {
  const [address, setAddress] = useState('');
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<'idle' | 'success' | 'fail'>('idle');

  const handleCheck = () => {
    if (!address) return;
    setChecking(true);
    // Simulate API call
    setTimeout(() => {
      setChecking(false);
      setResult('success'); // Mock success
    }, 2000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 relative overflow-hidden animate-fade-in-up">
      
      <div className="max-w-3xl w-full text-center relative z-10">
         
         <div className="inline-flex items-center gap-2 bg-brand-lime/20 border border-brand-lime/50 px-4 py-1 rounded-full mb-8 backdrop-blur-md">
            <div className="w-2 h-2 rounded-full bg-brand-lime animate-pulse"></div>
            <span className="text-brand-lime font-bold text-xs tracking-wider uppercase">Season 1 Live</span>
         </div>

         <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none mb-6">
           CLAIM YOUR <br />
           <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-lime">DROPS</span>
         </h1>

         <p className="text-white/60 text-lg md:text-xl max-w-lg mx-auto mb-12">
            Enter your wallet address to check eligibility for the Season 1 SocialFi reward pool.
         </p>

         <div className="max-w-lg mx-auto bg-white/10 p-2 rounded-full border border-white/20 backdrop-blur-lg flex focus-within:ring-2 focus-within:ring-brand-lime transition-all">
            <input 
              type="text" 
              placeholder="0x..." 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-transparent flex-grow px-6 text-white placeholder-white/30 outline-none font-mono"
            />
            <button 
              onClick={handleCheck}
              disabled={checking}
              className="bg-brand-lime text-brand-blue px-8 py-3 rounded-full font-black hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[140px]"
            >
               {checking ? 'SCANNING...' : 'CHECK NOW'}
            </button>
         </div>

         {result === 'success' && (
           <div className="mt-8 bg-green-500/20 border border-green-500/50 p-6 rounded-2xl animate-fade-in-up">
              <h3 className="text-2xl font-black text-white mb-2">CONGRATULATIONS! 🎉</h3>
              <p className="text-white/80">You are eligible for <span className="text-brand-lime font-bold">420 $CLUB</span> tokens.</p>
              <button className="mt-4 text-sm underline text-white hover:text-brand-lime">Claim period starts in 2 days</button>
           </div>
         )}
      </div>

      {/* Decorative Background Elements */}
      <Star className="absolute top-20 left-20 w-12 h-12 text-brand-lime animate-spin-slow opacity-50" />
      <Star className="absolute bottom-20 right-20 w-16 h-16 text-white animate-spin-slow opacity-20" />
      <Burst className="absolute top-1/2 left-[10%] w-24 h-24 text-brand-lime/30 rotate-12" />

    </div>
  );
};