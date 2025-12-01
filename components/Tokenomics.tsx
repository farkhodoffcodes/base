import React from 'react';
import { TokenDist } from '../types';
import { ArrowZigZag } from './Scribbles';

const distribution: TokenDist[] = [
  { label: 'Community', percentage: 40, color: '#CCFF00' },
  { label: 'Liquidity', percentage: 25, color: '#ffffff' },
  { label: 'Team', percentage: 15, color: '#00ccff' },
  { label: 'Marketing', percentage: 20, color: '#ff00cc' },
];

export const Tokenomics: React.FC = () => {
  return (
    <div className="pt-16 pb-32 px-6 md:px-12 animate-fade-in-up">
       <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          
          {/* Chart Section */}
          <div className="flex-1 relative">
             <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-[20px] border-white/5 flex items-center justify-center">
                {/* Conic Gradient Chart */}
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(
                      ${distribution[0].color} 0% 40%,
                      ${distribution[1].color} 40% 65%,
                      ${distribution[2].color} 65% 80%,
                      ${distribution[3].color} 80% 100%
                    )`,
                    maskImage: 'radial-gradient(transparent 55%, black 56%)',
                    WebkitMaskImage: 'radial-gradient(transparent 55%, black 56%)'
                  }}
                />
                
                {/* Center Content */}
                <div className="text-center z-10">
                   <p className="text-white/50 text-xs uppercase tracking-widest mb-1">Total Supply</p>
                   <h2 className="text-4xl md:text-5xl font-black text-white">1B</h2>
                   <p className="text-brand-lime font-bold">$CLUB</p>
                </div>
             </div>
             
             {/* Decorative Elements */}
             <ArrowZigZag className="absolute -bottom-10 -left-10 w-24 h-24 text-white opacity-50 rotate-45" />
          </div>

          {/* Details Section */}
          <div className="flex-1">
             <h1 className="text-5xl md:text-7xl font-black text-white mb-12 tracking-tighter">
                TOKEN<br/>
                <span className="text-brand-lime">ECONOMY</span>
             </h1>

             <div className="space-y-6">
                {distribution.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group cursor-default">
                     <div 
                        className="w-4 h-4 rounded-full shadow-[0_0_10px_currentColor]" 
                        style={{ backgroundColor: item.color, color: item.color }} 
                     />
                     <div className="flex-grow border-b border-white/10 pb-2 flex justify-between items-end group-hover:border-white/30 transition-colors">
                        <span className="text-xl font-bold text-white">{item.label}</span>
                        <span className="text-2xl font-black" style={{ color: item.color }}>{item.percentage}%</span>
                     </div>
                  </div>
                ))}
             </div>

             <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                <h4 className="text-white font-bold mb-2">Contract Address</h4>
                <div className="flex items-center justify-between bg-black/20 p-3 rounded-lg">
                   <code className="text-brand-lime font-mono text-xs md:text-sm truncate">0x1234...5678</code>
                   <button className="text-xs bg-white text-brand-blue px-3 py-1 rounded font-bold hover:bg-gray-200">Copy</button>
                </div>
             </div>
          </div>

       </div>
    </div>
  );
};