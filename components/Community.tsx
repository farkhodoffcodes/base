import React from 'react';
import { Spiral, Star, ArrowLoop } from './Scribbles';

export const Community: React.FC = () => {
  return (
    <div className="bg-brand-blue py-20 px-6 md:px-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
        
        <div className="relative mb-12">
           <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-[0.8]">
             JOIN THE <br/>
             <span className="text-brand-lime">#CLUB</span>
           </h2>
           <Spiral className="absolute -right-20 -top-10 w-32 h-32 text-white/10 animate-spin-slow hidden md:block" />
           <Star className="absolute -left-12 bottom-4 w-12 h-12 text-brand-lime animate-bounce-gentle" />
        </div>

        <p className="text-white/60 text-xl max-w-2xl mb-12 font-medium">
          Be part of the fastest growing SocialFi community on Base. 
          Get exclusive updates, memes, and alpha.
        </p>

        <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl">
           <a href="#" className="flex-1 group bg-white text-brand-blue p-1 rounded-2xl hover:scale-105 transition-transform duration-300">
              <div className="bg-white border-2 border-brand-blue border-dashed rounded-xl py-6 flex flex-col items-center gap-2 h-full justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                 <span className="text-2xl">🐦</span>
                 <span className="font-black text-xl uppercase">Twitter</span>
              </div>
           </a>
           
           <a href="#" className="flex-1 group bg-[#5865F2] text-white p-1 rounded-2xl hover:scale-105 transition-transform duration-300">
              <div className="bg-[#5865F2] border-2 border-white/20 border-dashed rounded-xl py-6 flex flex-col items-center gap-2 h-full justify-center group-hover:bg-white group-hover:text-[#5865F2] transition-colors">
                 <span className="text-2xl">💬</span>
                 <span className="font-black text-xl uppercase">Discord</span>
              </div>
           </a>
           
           <a href="#" className="flex-1 group bg-[#229ED9] text-white p-1 rounded-2xl hover:scale-105 transition-transform duration-300">
              <div className="bg-[#229ED9] border-2 border-white/20 border-dashed rounded-xl py-6 flex flex-col items-center gap-2 h-full justify-center group-hover:bg-white group-hover:text-[#229ED9] transition-colors">
                 <span className="text-2xl">✈️</span>
                 <span className="font-black text-xl uppercase">Telegram</span>
              </div>
           </a>
        </div>

        <div className="mt-24 w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 font-bold uppercase tracking-widest">
           <span>© 2024 Base Club</span>
           <div className="flex gap-6">
              <a href="#" className="hover:text-brand-lime transition-colors">Terms</a>
              <a href="#" className="hover:text-brand-lime transition-colors">Privacy</a>
              <a href="#" className="hover:text-brand-lime transition-colors">Brand Assets</a>
           </div>
        </div>
      </div>
    </div>
  );
};