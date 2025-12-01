import React from 'react';

export const ArrowLoop = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20,80 Q50,10 80,40 T90,80" />
    <path d="M80,70 L90,80 L95,65" />
  </svg>
);

export const ArrowZigZag = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M80,20 Q60,50 40,40 T20,80" />
    <path d="M30,85 L20,80 L15,65" />
  </svg>
);

export const CircleBadge = ({ className }: { className?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <div className="absolute inset-0 bg-brand-lime rounded-full animate-spin-slow">
       <svg viewBox="0 0 100 100" className="w-full h-full p-2">
        <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent"/>
        <text className="text-[11px] font-bold uppercase fill-black tracking-widest">
          <textPath xlinkHref="#curve">
            Get Started For Free • Get Started For Free •
          </textPath>
        </text>
      </svg>
    </div>
    <div className="relative z-10">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="7" y1="17" x2="17" y2="7"></line>
        <polyline points="7 7 17 7 17 17"></polyline>
      </svg>
    </div>
  </div>
);

export const SmallArrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10,40 Q25,25 40,10" />
    <path d="M30,10 L40,10 L40,20" />
  </svg>
);

export const Star = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="none">
     <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

export const ScribbleUnderline = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 20" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5,15 Q50,5 100,15 T195,10" />
  </svg>
);

export const Burst = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M50 10 V20 M50 80 V90 M90 50 H80 M20 50 H10 M78 22 L71 29 M29 71 L22 78 M78 78 L71 71 M29 29 L22 22" />
  </svg>
);

export const Spiral = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M50,50 m-2,0 a 2,2 0 1,0 4,0 a 4,4 0 1,0 -8,0 a 8,8 0 1,0 16,0 a 16,16 0 1,0 -32,0 a 32,32 0 1,0 64,0" opacity="0.8" />
  </svg>
);