import React from 'react';
import { useGame } from '../contexts/GameContext';
import { 
  Home, 
  Swords, 
  ShoppingCart, 
  Beer, 
  Dumbbell,
  User,
  Backpack
} from 'lucide-react';

const navItems = [
  { id: 'town', name: 'Főtér', icon: Home },
  { id: 'character', name: 'Karakter', icon: User },
  { id: 'arena', name: 'Aréna', icon: Swords },
  { id: 'marketplace', name: 'Piac', icon: ShoppingCart },
  { id: 'inventory', name: 'Felszerelés', icon: Backpack },
  { id: 'training', name: 'Edzés', icon: Dumbbell },
  { id: 'tavern', name: 'Kocsma', icon: Beer },
];

export default function Navigation() {
  const { state, dispatch } = useGame();

  return (
    <nav className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-lg p-4 shadow-2xl border border-slate-700">
      <h3 className="text-lg font-bold text-yellow-400 mb-4 text-center border-b border-yellow-400/30 pb-2">
        Játék Területek
      </h3>
      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = state.currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'SET_VIEW', payload: item.id })}
              className={`
                w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-300 text-left
                ${isActive 
                  ? 'bg-blue-600 shadow-lg text-white' 
                  : 'bg-slate-700/50 hover:bg-slate-600 text-gray-300 hover:text-white'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}