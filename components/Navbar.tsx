import React from 'react';
import { NavItem, Page } from '../types';

const navItems: NavItem[] = [
  { label: 'About Club', id: 'about' },
  { label: 'My stats', id: 'stats' },
  { label: 'Tokenomic', id: 'tokenomic' },
  { label: 'Airdrop', id: 'airdrop' },
];

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="flex items-center justify-between px-6 py-6 md:px-12 relative z-50">
      {/* Logo */}
      <button onClick={() => onNavigate('home')} className="flex items-center gap-2 hover:scale-105 transition-transform">
        <div className="relative">
          <div className="bg-white rounded-full px-4 py-1.5 flex items-center justify-center">
            <span className="font-black text-brand-blue text-sm tracking-wide">BASE</span>
          </div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-white clip-triangle transform rotate-45"></div>
        </div>
        <span className="font-bold text-brand-lime tracking-wider text-sm border border-brand-lime/50 rounded-full px-3 py-1 bg-brand-blue/30 backdrop-blur-sm">CLUB</span>
      </button>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-1 bg-black/10 backdrop-blur-md rounded-full px-2 py-1.5 border border-white/5 shadow-lg">
        {navItems.map((item) => (
          <button 
            key={item.id} 
            onClick={() => onNavigate(item.id)}
            className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-300 ${
              currentPage === item.id 
                ? 'bg-white text-brand-blue shadow-md' 
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Connect Wallet Button */}
      <button className="hidden md:block border border-white rounded-full px-6 py-2 text-xs font-bold hover:bg-white hover:text-brand-blue transition-colors duration-300">
        Connect wallet
      </button>
      
      {/* Mobile Menu Icon (Placeholder for now) */}
      <div className="md:hidden flex gap-2">
         {/* Simple mobile indicator of current page */}
         <div className="bg-white/10 px-2 py-1 rounded text-[10px] font-bold uppercase border border-white/20">
            {currentPage}
         </div>
      </div>
    </nav>
  );
};