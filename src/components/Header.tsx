import React from 'react';
import { useGame } from '../contexts/GameContext';
import { Crown, Coins, Heart, Zap } from 'lucide-react';

export default function Header() {
  const { state } = useGame();
  const { character } = state;

  return (
    <header className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-lg p-6 shadow-2xl border border-blue-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Crown className="w-8 h-8 text-yellow-400" />
          <div>
            <h1 className="text-3xl font-bold text-yellow-400">Vitézség Krónikái</h1>
            <p className="text-blue-300">Középkori Fantasy Kaland</p>
          </div>
        </div>
        
        <div className="bg-black/20 rounded-lg p-4 backdrop-blur-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-300">Szint:</span>
              <span className="font-bold text-yellow-400">{character.level}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-gray-300">ÉP:</span>
              <span className="font-bold text-red-400">{character.health}/{character.maxHealth}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-gray-300">MP:</span>
              <span className="font-bold text-blue-400">{character.mana}/{character.maxMana}</span>
            </div>
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-gray-300">Arany:</span>
              <span className="font-bold text-yellow-400">{character.gold}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}