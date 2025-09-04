import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Home, Users, Scroll, Star } from 'lucide-react';

export default function TownSquare() {
  const { dispatch } = useGame();

  const quickActions = [
    {
      name: 'Aréna Belépés',
      description: 'Harcolj vad szörnyekkel és bizonyítsd értéked',
      icon: Star,
      action: () => dispatch({ type: 'SET_VIEW', payload: 'arena' }),
      color: 'from-red-600 to-red-800',
    },
    {
      name: 'Piac Látogatás',
      description: 'Vásárolj és adj el felszerelést',
      icon: Users,
      action: () => dispatch({ type: 'SET_VIEW', payload: 'marketplace' }),
      color: 'from-green-600 to-green-800',
    },
    {
      name: 'Karakter Ellenőrzés',
      description: 'Nézd meg statisztikáidat és fejlődésed',
      icon: Scroll,
      action: () => dispatch({ type: 'SET_VIEW', payload: 'character' }),
      color: 'from-blue-600 to-blue-800',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <Home className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Főtér</h2>
        <p className="text-gray-300 text-lg">
          Üdvözöl a birodalmunk szívében, bátor kalandor! Válaszd bölcsen az utadat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.action}
              className={`
                bg-gradient-to-br ${action.color} p-6 rounded-lg shadow-xl 
                hover:scale-105 transition-all duration-300 text-left
                border border-white/10 hover:border-white/20
              `}
            >
              <Icon className="w-12 h-12 text-white mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">{action.name}</h3>
              <p className="text-gray-200">{action.description}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-8 bg-black/30 rounded-lg p-6 backdrop-blur-sm">
        <h3 className="text-xl font-bold text-yellow-400 mb-4">Városi Hírek</h3>
        <div className="space-y-3">
          <p className="text-gray-300">🏆 A Nagy Torna közeledik! Készülj fel a dicsőségre.</p>
          <p className="text-gray-300">⚔️ Új fegyverek érkeztek a piacra távoli földekről.</p>
          <p className="text-gray-300">🍺 A kocsmáros ősi kincsekről mesél bátor lelkeknek.</p>
        </div>
      </div>
    </div>
  );
}