import React from 'react';
import { SmallArrow } from './Scribbles';

const features = [
  {
    title: "SUBSCRIBE TO CREATORS",
    desc: "you will receive $CLUB every second",
    widget: (
      <div className="bg-brand-blue rounded-xl p-3 flex items-center gap-3 w-fit transform -rotate-2">
        <div className="w-8 h-8 rounded-full border border-white/30 overflow-hidden">
          <img src="https://picsum.photos/seed/feature1/100/100" alt="creator" />
        </div>
        <div className="bg-brand-lime px-2 py-1 rounded text-[10px] font-bold text-brand-blue">
          20.24 $CLUB
        </div>
      </div>
    )
  },
  {
    title: "CHOOSE HIGHT $CLUB REWARDS",
    desc: "each account has a different of $CLUB",
    widget: (
      <div className="flex items-center gap-2 transform translate-x-2">
         <div className="bg-brand-blue text-white text-[10px] px-4 py-2 rounded-full font-mono">
            20.4220
         </div>
         <span className="font-bold text-xs text-brand-blue">$CLUB</span>
         <div className="bg-brand-lime rounded-full p-2 text-brand-blue">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
         </div>
      </div>
    )
  },
  {
    title: "STAKE $CLUB FOR CREATORS",
    desc: "you will receive $CLUB every month",
    widget: (
      <div className="relative">
        <div className="bg-brand-lime rounded-[2rem] px-5 py-3 text-center min-w-[140px]">
           <div className="text-[9px] font-bold text-brand-blue/60 uppercase mb-0.5">Est. Monthly $CLUB</div>
           <div className="text-xl font-black text-brand-blue tracking-tight">188.34257</div>
        </div>
        <div className="absolute -bottom-2 right-4 w-4 h-4 bg-brand-lime transform rotate-45"></div>
      </div>
    )
  }
];

export const Features: React.FC = () => {
  return (
    <div className="bg-white rounded-t-[3rem] pt-16 pb-20 px-6 md:px-12 mt-20 relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {features.map((feature, idx) => (
          <div 
            key={idx} 
            className="flex flex-col items-center text-center group opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${idx * 200}ms`, animationFillMode: 'forwards' }}
          >
            <h3 className="text-black font-black text-lg md:text-xl uppercase leading-none mb-2 max-w-[200px]">
              {feature.title}
            </h3>
            <p className="text-gray-500 text-[10px] md:text-xs font-medium mb-6">
              {feature.desc}
            </p>
            <div className="relative transition-transform duration-300 group-hover:scale-110">
              {feature.widget}
              
              {/* Drawn Arrows between items (Decorational) */}
              {idx < features.length - 1 && (
                <div className="hidden md:block absolute -right-24 top-1/2 transform -translate-y-1/2 text-black w-12 h-12">
                   <SmallArrow className={`w-12 h-12 ${idx === 0 ? 'rotate-12' : '-rotate-12 scale-y-[-1]'}`} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};