import React, { useState } from 'react';
import { GameProvider } from './contexts/GameContext';
import Header from './components/Header';
import Navigation from './components/Navigation';
import GameArea from './components/GameArea';

function App() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <Header />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-8">
            <div className="lg:col-span-1">
              <Navigation />
            </div>
            <div className="lg:col-span-3">
              <GameArea />
            </div>
          </div>
        </div>
      </div>
    </GameProvider>
  );
}

export default App;