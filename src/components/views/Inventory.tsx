import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Backpack, Package, Star, Sword, Shield } from 'lucide-react';

export default function Inventory() {
  const { state, dispatch } = useGame();
  const { inventory, equippedItems } = state;

  const equipItem = (item: any) => {
    dispatch({ type: 'EQUIP_ITEM', payload: item });
  };

  const unequipItem = (type: any) => {
    dispatch({ type: 'UNEQUIP_ITEM', payload: type });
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

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'weapon': return Sword;
      case 'armor': return Shield;
      case 'shield': return Shield;
      default: return Package;
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <Backpack className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Felszerelés és Tárgyak</h2>
        <p className="text-gray-300 text-lg">
          Kezeld felszerelésed és tárgyaid
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Currently Equipped */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">Jelenleg Felszerelt</h3>
          <div className="space-y-4">
            {Object.entries(equippedItems).map(([type, item]) => {
              if (!item) return null;
              const Icon = getItemIcon(type);
              
              return (
                <div
                  key={type}
                  className={`bg-slate-700/50 rounded-lg p-4 border-2 ${getRarityBorder(item.rarity)}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-yellow-400" />
                      <span className={`font-bold ${getRarityColor(item.rarity)}`}>
                        {item.name}
                      </span>
                    </div>
                    <button
                      onClick={() => unequipItem(type)}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded transition-colors"
                    >
                      Levesz
                    </button>
                  </div>
                  <div className="text-xs text-gray-400">
                    {item.attack && `Támadás: +${item.attack} `}
                    {item.defense && `Védelem: +${item.defense}`}
                  </div>
                </div>
              );
            })}
            {Object.values(equippedItems).every(item => !item) && (
              <p className="text-gray-500 text-center py-4">Nincs felszerelt tárgy</p>
            )}
          </div>
        </div>

        {/* Inventory */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">Táskád</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {inventory.map((item) => {
              const Icon = getItemIcon(item.type);
              
              return (
                <div
                  key={item.id}
                  className={`bg-slate-700/50 rounded-lg p-3 border-2 ${getRarityBorder(item.rarity)}
                             hover:bg-slate-600/50 transition-colors duration-300`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-yellow-400" />
                      <span className={`font-bold ${getRarityColor(item.rarity)}`}>
                        {item.name}
                      </span>
                    </div>
                    <button
                      onClick={() => equipItem(item)}
                      className="text-xs bg-green-600 hover:bg-green-700 px-2 py-1 rounded transition-colors"
                    >
                      Felszerel
                    </button>
                  </div>
                  <div className="text-xs text-gray-400">
                    {item.attack && `Támadás: +${item.attack} `}
                    {item.defense && `Védelem: +${item.defense}`}
                  </div>
                </div>
              );
            })}
            {inventory.length === 0 && (
              <p className="text-gray-500 text-center py-4">A táskád üres</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}