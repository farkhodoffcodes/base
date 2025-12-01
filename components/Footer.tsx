import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-center py-8 px-6 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto gap-4">
        <div className="text-[10px] text-gray-400 font-medium">
          © 2024 BASE CLUB. All rights reserved.
        </div>
        
        <div className="flex gap-4">
          {['Twitter', 'Discord', 'Telegram', 'Docs'].map(link => (
             <a key={link} href="#" className="text-xs font-bold text-gray-500 hover:text-brand-blue transition-colors">
               {link}
             </a>
          ))}
        </div>
      </div>
    </footer>
  );
};