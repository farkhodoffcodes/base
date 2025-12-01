import React from 'react';
import { ArrowLoop, Star, ScribbleUnderline } from './Scribbles';

export const About: React.FC = () => {
  return (
    <div className="pt-20 pb-32 px-6 md:px-12 relative animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20 relative">
           <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none mb-4">
             WE ARE <br/>
             <span className="text-brand-lime relative inline-block">
               THE CLUB
               <ScribbleUnderline className="absolute -bottom-4 left-0 w-full h-8 text-white" />
             </span>
           </h1>
           <p className="text-white/70 max-w-2xl mx-auto text-lg md:text-xl font-medium mt-8">
             Redefining SocialFi on the Base ecosystem through community-driven rewards and sustainable engagement.
           </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "COMMUNITY FIRST",
              desc: "We believe in the power of the collective. Every feature is designed to maximize social interaction and mutual growth.",
              icon: "🤝"
            },
            {
              title: "FAIR LAUNCH",
              desc: "No VC allocation. No pre-sale dumping. Just pure, organic growth driven by the people who matter most.",
              icon: "🚀"
            },
            {
              title: "REAL YIELD",
              desc: "Generate sustainable revenue through creator subscriptions and engagement farming. Not just inflationary tokens.",
              icon: "💎"
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="text-4xl mb-6 bg-white/10 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4 uppercase">{item.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <div className="inline-block relative">
            <button className="bg-brand-lime text-brand-blue font-black text-xl px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-[0_0_40px_rgba(204,255,0,0.3)]">
              JOIN THE REVOLUTION
            </button>
            <ArrowLoop className="absolute -right-24 -top-12 w-24 h-24 text-white rotate-12 hidden md:block" />
          </div>
        </div>

      </div>
    </div>
  );
};