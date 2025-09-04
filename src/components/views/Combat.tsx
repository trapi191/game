import React, { useState } from 'react';
import { useGame } from '../../contexts/GameContext';
import { Swords, Heart, Shield, Zap, ArrowLeft } from 'lucide-react';

export default function Combat() {
  const { state, dispatch } = useGame();
  const { character, currentEnemy, combatLog } = state;
  const [isAttacking, setIsAttacking] = useState(false);

  if (!currentEnemy) {
    return null;
  }

  const attack = () => {
    if (isAttacking) return;
    
    setIsAttacking(true);
    
    // Calculate damage
    const playerDamage = Math.max(1, character.strength + Math.floor(Math.random() * 10) - currentEnemy.defense);
    const enemyDamage = Math.max(1, currentEnemy.attack + Math.floor(Math.random() * 8) - character.defense);
    
    dispatch({ type: 'ATTACK', payload: { damage: playerDamage, enemyDamage: enemyDamage } });
    dispatch({ type: 'ADD_COMBAT_LOG', payload: `${playerDamage} sebzést okozol ${currentEnemy.name}-nak` });
    
    setTimeout(() => {
      if (currentEnemy.health - playerDamage <= 0) {
        // Enemy defeated
        dispatch({ type: 'ADD_COMBAT_LOG', payload: `${currentEnemy.name} legyőzve!` });
        dispatch({ type: 'GAIN_EXPERIENCE', payload: currentEnemy.experience });
        dispatch({ type: 'GAIN_GOLD', payload: currentEnemy.gold });
        
        setTimeout(() => {
          dispatch({ type: 'END_COMBAT' });
          dispatch({ type: 'SET_VIEW', payload: 'arena' });
        }, 2000);
      } else if (character.health - enemyDamage <= 0) {
        // Player defeated
        dispatch({ type: 'ADD_COMBAT_LOG', payload: 'Legyőztek!' });
        setTimeout(() => {
          dispatch({ type: 'END_COMBAT' });
          dispatch({ type: 'SET_VIEW', payload: 'tavern' });
        }, 2000);
      } else {
        // Combat continues
        dispatch({ type: 'ADD_COMBAT_LOG', payload: `${currentEnemy.name} ${enemyDamage} sebzést okoz neked` });
      }
      setIsAttacking(false);
    }, 1000);
  };

  const flee = () => {
    dispatch({ type: 'ADD_COMBAT_LOG', payload: 'Elmenekülsz a harcból!' });
    dispatch({ type: 'END_COMBAT' });
    dispatch({ type: 'SET_VIEW', payload: 'town' });
  };

  return (
    <div className="bg-gradient-to-br from-red-900 to-slate-900 rounded-lg p-6 shadow-2xl border border-red-700">
      <div className="text-center mb-8">
        <Swords className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-red-400 mb-2">Harci Aréna</h2>
        <p className="text-gray-300">Harcolj dicsőségért és kincsért!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Player Stats */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-blue-400 mb-4">{character.name}</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Egészség</span>
                <span>{character.health}/{character.maxHealth}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(character.health / character.maxHealth) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Mana</span>
                <span>{character.mana}/{character.maxMana}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(character.mana / character.maxMana) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Swords className="w-4 h-4 text-red-400" />
                <span>ERŐ: {character.strength}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-blue-400" />
                <span>VÉD: {character.defense}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enemy Stats */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-red-400 mb-4">{currentEnemy.name}</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Egészség</span>
                <span>{currentEnemy.health}/{currentEnemy.maxHealth}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(currentEnemy.health / currentEnemy.maxHealth) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Swords className="w-4 h-4 text-red-400" />
                <span>TÁM: {currentEnemy.attack}</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-blue-400" />
                <span>VÉD: {currentEnemy.defense}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Combat Actions */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={attack}
          disabled={isAttacking || character.health <= 0 || currentEnemy.health <= 0}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 
                    px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Swords className="w-5 h-5" />
          {isAttacking ? 'Támadás...' : 'Támadás'}
        </button>
        
        <button
          onClick={flee}
          disabled={isAttacking}
          className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 
                    px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300
                    disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Menekülés
        </button>
      </div>

      {/* Combat Log */}
      <div className="mt-8 bg-black/40 rounded-lg p-6">
        <h3 className="text-lg font-bold text-yellow-400 mb-4">Harci Napló</h3>
        <div className="max-h-40 overflow-y-auto space-y-2">
          {combatLog.map((log, index) => (
            <p key={index} className="text-gray-300 text-sm">{log}</p>
          ))}
        </div>
      </div>
    </div>
  );
}