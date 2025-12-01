import React from 'react';
import { GlassCard } from './GlassCard';
import { ArrowLoop, ArrowZigZag, CircleBadge } from './Scribbles';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full flex flex-col items-center pt-10 md:pt-16 pb-32 overflow-hidden min-h-[80vh]">
      
      {/* Background Grid Layer */}
      <div className="absolute inset-0 bg-grid-pattern z-0 pointer-events-none" />

      {/* Main Typography Layer */}
      <div className="relative z-10 flex flex-col items-center leading-none select-none">
        
        {/* Line 1: #CLUB */}
        <div className="flex items-center gap-4 ml-[-5vw]">
             <h1 className="text-[18vw] md:text-[11rem] font-black text-white tracking-tighter leading-[0.8]">
              <span className="text-brand-lime">#</span>CLUB
            </h1>
        </div>

        {/* Line 2: SOCIALFI */}
        <div className="relative">
           <h1 className="text-[18vw] md:text-[11rem] font-black text-white tracking-tighter leading-[0.8] relative z-0">
             SOCIALFI
           </h1>
           
           {/* Decorative curved arrow */}
           <div className="absolute -top-4 -right-8 md:-right-20 w-24 md:w-40 text-brand-lime z-20 transform rotate-12">
             <ArrowLoop className="w-full h-full drop-shadow-[0_0_10px_rgba(204,255,0,0.5)]" />
           </div>

           {/* Floating Card 1: Pearl.eth */}
           <div className="absolute -top-10 right-[10%] md:right-[15%] z-20 animate-float hidden md:block">
              <GlassCard 
                username="pearl.eth"
                points="293.562 points"
                avatar="https://picsum.photos/seed/pearl/200/200"
                className="w-40 md:w-48 transform rotate-6 hover:rotate-0 transition-transform duration-300"
              />
           </div>
        </div>

        {/* Line 3: PEOPLE */}
        <div className="relative w-full text-center">
            <h1 className="text-[18vw] md:text-[11rem] font-black text-white tracking-tighter leading-[0.8] relative z-10">
              PEOPLE
            </h1>

             {/* Floating Card 2: Baseclub.eth */}
             <div className="absolute top-[-20%] left-[5%] md:left-[20%] z-20 animate-float-delayed">
              <GlassCard 
                username="baseclub.eth"
                points="23.422 points"
                avatar="https://picsum.photos/seed/baseclub/200/200"
                variant="blue"
                className="w-36 md:w-44 transform -rotate-12 hover:rotate-0 transition-transform duration-300"
              />
           </div>

           {/* Zigzag Arrow */}
           <div className="absolute bottom-4 left-4 md:bottom-10 md:left-[15%] w-20 md:w-32 text-brand-lime z-0 transform -rotate-12">
              <ArrowZigZag className="w-full h-full" />
           </div>

           {/* Circular Badge */}
           <div className="absolute -bottom-10 right-4 md:-right-4 md:bottom-4 z-30">
              <CircleBadge className="w-24 h-24 md:w-32 md:h-32 text-brand-lime" />
           </div>
        </div>
      </div>
      
      {/* Mobile adjustments for floating cards (Only visible on small screens to ensure they don't block text too much) */}
      <div className="md:hidden w-full h-40 relative mt-8">
         <div className="absolute left-4 top-0 z-20 animate-float-delayed">
              <GlassCard 
                username="baseclub.eth"
                points="23.422 points"
                avatar="https://picsum.photos/seed/baseclub/200/200"
                variant="blue"
                className="w-32 transform -rotate-6"
              />
           </div>
           <div className="absolute right-4 top-4 z-20 animate-float">
              <GlassCard 
                username="pearl.eth"
                points="293.562 points"
                avatar="https://picsum.photos/seed/pearl/200/200"
                className="w-32 transform rotate-6"
              />
           </div>
      </div>

    </div>
  );
};