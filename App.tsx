import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Roadmap } from './components/Roadmap';
import { Community } from './components/Community';
import { About } from './components/About';
import { Stats } from './components/Stats';
import { Tokenomics } from './components/Tokenomics';
import { Airdrop } from './components/Airdrop';
import { Page } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-brand-blue font-sans text-white selection:bg-brand-lime selection:text-brand-blue flex flex-col overflow-x-hidden">
      
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-grow flex flex-col w-full">
        {currentPage === 'home' && (
          <>
            <Hero />
            <Features />
            <Roadmap />
            <Community />
          </>
        )}
        
        {currentPage === 'about' && <About />}
        
        {currentPage === 'stats' && <Stats />}
        
        {currentPage === 'tokenomic' && <Tokenomics />}
        
        {currentPage === 'airdrop' && <Airdrop />}
      </main>
      
      {/* Footer removed as per request */}
    </div>
  );
}

export default App;