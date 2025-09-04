import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { ShoppingCart, Coins, Star } from 'lucide-react';
import { marketplaceItems } from '../../data/equipment';

export default function Marketplace() {
  const { state, dispatch } = useGame();
  const { character } = state;

  const buyItem = (item: any) => {
    if (character.gold >= item.value) {
      dispatch({ type: 'BUY_EQUIPMENT', payload: item });
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400';
      case 'uncommon': return 'text-green-400';
      case 'rare': return 'text-blue-400';
      case 'epic': return 'text-purple-400';
      case 'legendary': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-500';
      case 'uncommon': return 'border-green-500';
      case 'rare': return 'border-blue-500';
      case 'epic': return 'border-purple-500';
      case 'legendary': return 'border-yellow-500';
      default: return 'border-gray-500';
    }
  };

  const getTypeTranslation = (type: string) => {
    switch (type) {
      case 'weapon': return 'fegyver';
      case 'armor': return 'páncél';
      case 'shield': return 'pajzs';
      case 'accessory': return 'kiegészítő';
      default: return type;
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <ShoppingCart className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Piac</h2>
        <p className="text-gray-300 text-lg">
          A legfinomabb fegyverek és páncélok a birodalomból
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketplaceItems.map((item) => (
          <div
            key={item.id}
            className={`bg-black/30 rounded-lg p-4 backdrop-blur-sm border-2 ${getRarityBorder(item.rarity)}
                       hover:scale-105 transition-all duration-300`}
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className={`text-lg font-bold ${getRarityColor(item.rarity)}`}>
                {item.name}
              </h3>
              <div className="flex items-center gap-1">
                <Star className={`w-4 h-4 ${getRarityColor(item.rarity)}`} />
                <span className={`text-sm ${getRarityColor(item.rarity)} capitalize`}>
                  {item.rarity}
                </span>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-gray-300 mb-4">
              <div>Típus: <span className="capitalize">{getTypeTranslation(item.type)}</span></div>
              {item.attack && <div>Támadás: <span className="text-red-400">+{item.attack}</span></div>}
              {item.defense && <div>Védelem: <span className="text-blue-400">+{item.defense}</span></div>}
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="font-bold text-yellow-400">{item.value}</span>
              </div>
              <button
                onClick={() => buyItem(item)}
                disabled={character.gold < item.value}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 
                          px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm
                          disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Vásárlás
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}