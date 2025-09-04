import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Dumbbell, TrendingUp, Sword, Shield, Wind, Brain } from 'lucide-react';

export default function Training() {
  const { state, dispatch } = useGame();
  const { character } = state;

  const trainings = [
    {
      stat: 'strength',
      name: 'Erő Edzés',
      description: 'Növeld fizikai erőd és sebzésed',
      icon: Sword,
      color: 'from-red-600 to-red-800',
      cost: character.strength * 10,
    },
    {
      stat: 'defense',
      name: 'Védelem Edzés', 
      description: 'Javítsd ellenálló képességed és sebzéscsökkentésed',
      icon: Shield,
      color: 'from-blue-600 to-blue-800',
      cost: character.defense * 10,
    },
    {
      stat: 'agility',
      name: 'Ügyesség Edzés',
      description: 'Növeld sebességed és kritikus találat esélyedet',
      icon: Wind,
      color: 'from-green-600 to-green-800',
      cost: character.agility * 10,
    },
    {
      stat: 'intelligence',
      name: 'Intelligencia Edzés',
      description: 'Növeld mana kapacitásod és mágikus erőd',
      icon: Brain,
      color: 'from-purple-600 to-purple-800',
      cost: character.intelligence * 10,
    },
  ];

  const trainStat = (stat: string, cost: number) => {
    if (character.gold >= cost) {
      dispatch({ type: 'TRAIN_STAT', payload: { stat, cost } });
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <Dumbbell className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Edzőtér</h2>
        <p className="text-gray-300 text-lg">
          Csiszold képességeid és válj erősebbé
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trainings.map((training) => {
          const Icon = training.icon;
          const currentStatValue = (character as any)[training.stat];
          const canAfford = character.gold >= training.cost;
          
          return (
            <div
              key={training.stat}
              className="bg-black/30 rounded-lg p-6 backdrop-blur-sm border border-slate-600"
            >
              <div className="text-center mb-4">
                <Icon className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-white">{training.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{training.description}</p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-300">Jelenlegi Szint:</span>
                  <span className="text-2xl font-bold text-yellow-400">{currentStatValue}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Következő Szint:</span>
                  <span className="text-lg font-bold text-green-400">{currentStatValue + 1}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-300">Edzés Költsége:</span>
                <span className="font-bold text-yellow-400">{training.cost} Arany</span>
              </div>

              <button
                onClick={() => trainStat(training.stat, training.cost)}
                disabled={!canAfford}
                className={`
                  w-full bg-gradient-to-r ${training.color} p-3 rounded-lg font-bold 
                  transition-all duration-300 flex items-center justify-center gap-2
                  ${canAfford 
                    ? 'hover:scale-105 shadow-lg' 
                    : 'opacity-50 cursor-not-allowed'
                  }
                `}
              >
                <TrendingUp className="w-5 h-5" />
                {canAfford ? 'Képesség Edzése' : 'Nincs Elég Arany'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-black/30 rounded-lg p-6 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-yellow-400 mb-4">Edzési Tippek</h3>
        <div className="space-y-2 text-gray-300">
          <p>• Az edzés költsége nő, ahogy a statisztikáid magasabbak lesznek</p>
          <p>• Minden statisztika különböző előnyöket nyújt harcban</p>
          <p>• A kiegyensúlyozott edzés a kulcs a legendás hős váláshoz</p>
          <p>• Látogasd meg az arénát, hogy teszteld javított képességeid</p>
        </div>
      </div>
    </div>
  );
}