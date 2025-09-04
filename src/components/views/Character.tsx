import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { User, Award, TrendingUp, Shield, Sword, Zap, Brain, Wind } from 'lucide-react';

export default function Character() {
  const { state } = useGame();
  const { character } = state;

  const experienceToNextLevel = (character.level * 100) - character.experience;
  const experienceProgress = ((character.experience % 100) / 100) * 100;

  const stats = [
    { name: 'Erő', value: character.strength, icon: Sword, color: 'text-red-400' },
    { name: 'Védelem', value: character.defense, icon: Shield, color: 'text-blue-400' },
    { name: 'Ügyesség', value: character.agility, icon: Wind, color: 'text-green-400' },
    { name: 'Intelligencia', value: character.intelligence, icon: Brain, color: 'text-purple-400' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <User className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Karakter Profil</h2>
        <p className="text-gray-300">Nézd meg fejlődésed és képességeid</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Character Info */}
        <div className="space-y-6">
          <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" />
              Alapinformációk
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Név:</span>
                <span className="font-bold text-white">{character.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Szint:</span>
                <span className="font-bold text-yellow-400">{character.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Tapasztalat:</span>
                <span className="font-bold text-blue-400">{character.experience}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Következő szintig:</span>
                <span className="font-bold text-green-400">{experienceToNextLevel} TP</span>
              </div>
            </div>
            
            {/* Experience Bar */}
            <div className="mt-4">
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span>Tapasztalat Haladás</span>
                <span>{experienceProgress.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${experienceProgress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Health and Mana */}
          <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Életerő
            </h3>
            <div className="space-y-4">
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
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Harci Statisztikák
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={stat.name}
                  className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-600/50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-gray-300 text-sm">{stat.name}</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}