import React from 'react';

export const Roadmap: React.FC = () => {
  return (
    <div className="bg-brand-blue py-24 px-6 md:px-12 border-t border-white/5 relative z-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white text-center mb-16 uppercase animate-fade-in-up">
          The <span className="text-brand-lime">Journey</span>
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-white/10 rounded-full"></div>

          <div className="space-y-12">
            {[
              { phase: "01", title: "Inception", status: "Completed", desc: "Concept validation, Team formation, and initial SocialFi mechanics design." },
              { phase: "02", title: "Alpha Launch", status: "Active", desc: "Private access for OG members. Testing the bonding curve and creator rewards." },
              { phase: "03", title: "Public Mainnet", status: "Upcoming", desc: "Open to the world. Token generation event (TGE) and CEX listings." },
              { phase: "04", title: "DAO Governance", status: "Future", desc: "Full decentralization. Community takes control of the protocol treasury." }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className={`flex items-center justify-between ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} opacity-0 animate-fade-in-up`}
                style={{ animationDelay: `${idx * 200 + 300}ms`, animationFillMode: 'forwards' }}
              >
                
                {/* Content Side */}
                <div className={`w-[45%] ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                   <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors duration-300 group">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 ${
                        item.status === 'Completed' ? 'bg-green-500/20 text-green-400' :
                        item.status === 'Active' ? 'bg-brand-lime text-brand-blue' :
                        'bg-white/10 text-white/50'
                      }`}>
                        {item.status}
                      </span>
                      <h3 className="text-2xl font-black text-white mb-2 group-hover:text-brand-lime transition-colors">{item.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                   </div>
                </div>

                {/* Center Node */}
                <div className="relative z-10 w-12 h-12 bg-brand-blue border-4 border-brand-lime rounded-full flex items-center justify-center font-bold text-white shadow-[0_0_20px_rgba(204,255,0,0.5)] transition-transform duration-300 hover:scale-125">
                   {item.phase}
                </div>

                {/* Empty Side for balance */}
                <div className="w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};