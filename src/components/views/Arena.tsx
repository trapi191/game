import React, { useState } from 'react';
import { useGame } from '../../contexts/GameContext';
import { Swords, Trophy, Skull, Star } from 'lucide-react';
import { enemies } from '../../data/enemies';

export default function Arena() {
  const { state, dispatch } = useGame();
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  const difficulties = {
    easy: { name: 'Kezdő', color: 'from-green-600 to-green-800', enemies: enemies.easy },
    medium: { name: 'Veterán', color: 'from-yellow-600 to-yellow-800', enemies: enemies.medium },
    hard: { name: 'Bajnok', color: 'from-red-600 to-red-800', enemies: enemies.hard },
  };

  const startBattle = (enemy: any) => {
    dispatch({ type: 'START_COMBAT', payload: enemy });
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <Swords className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Az Aréna</h2>
        <p className="text-gray-300 text-lg">
          Nézz szembe félelmetes ellenfelekkel és bizonyítsd vitézséged!
        </p>
      </div>

      {/* Difficulty Selection */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Válaszd ki a Kihívást
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(difficulties).map(([key, difficulty]) => (
            <button
              key={key}
              onClick={() => setSelectedDifficulty(key as any)}
              className={`
                bg-gradient-to-br ${difficulty.color} p-4 rounded-lg shadow-xl 
                transition-all duration-300 border-2
                ${selectedDifficulty === key 
                  ? 'border-white scale-105' 
                  : 'border-transparent hover:border-white/50 hover:scale-102'
                }
              `}
            >
              <h4 className="text-lg font-bold text-white mb-2">{difficulty.name}</h4>
              <div className="flex justify-center">
                {Array.from({ length: Object.keys(difficulties).indexOf(key) + 1 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Enemy Selection */}
      <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
        <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
          <Skull className="w-5 h-5" />
          Elérhető Ellenfelek - {difficulties[selectedDifficulty].name}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {difficulties[selectedDifficulty].enemies.map((enemy, index) => (
            <div
              key={index}
              className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-600/50 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-lg font-bold text-white">{enemy.name}</h4>
                <span className="text-sm text-yellow-400 font-semibold">{enemy.level}. szint</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-300 mb-4">
                <div>Egészség: {enemy.maxHealth}</div>
                <div>Támadás: {enemy.attack}</div>
                <div>Védelem: {enemy.defense}</div>
                <div>Jutalom: {enemy.gold} arany</div>
              </div>
              <button
                onClick={() => startBattle(enemy)}
                disabled={state.character.health <= 0}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 
                          px-4 py-2 rounded-lg font-semibold transition-all duration-300
                          disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Kihívás
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}