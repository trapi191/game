import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Beer, Heart, Zap, Coins } from 'lucide-react';

export default function Tavern() {
  const { state, dispatch } = useGame();
  const { character } = state;

  const restCost = 20;
  const canAfford = character.gold >= restCost;
  const needsRest = character.health < character.maxHealth || character.mana < character.maxMana;

  const rest = () => {
    if (canAfford) {
      dispatch({ type: 'GAIN_GOLD', payload: -restCost });
      dispatch({ type: 'REST' });
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 shadow-2xl border border-slate-700">
      <div className="text-center mb-8">
        <Beer className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-yellow-400 mb-2">Az Arany Griff Kocsma</h2>
        <p className="text-gray-300 text-lg">
          Pihenj, gyógyulj, és hallgass meséket társkalandoroktól
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Rest Area */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Pihenés és Gyógyulás
          </h3>
          
          <div className="space-y-4 mb-6">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300">Jelenlegi Egészség:</span>
                <span className="font-bold text-red-400">{character.health}/{character.maxHealth}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(character.health / character.maxHealth) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <div className="bg-slate-700/50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300">Jelenlegi Mana:</span>
                <span className="font-bold text-blue-400">{character.mana}/{character.maxMana}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(character.mana / character.maxMana) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Coins className="w-5 h-5 text-yellow-400" />
              <span className="text-gray-300">Pihenés Költsége: </span>
              <span className="font-bold text-yellow-400">{restCost} Arany</span>
            </div>
            
            <button
              onClick={rest}
              disabled={!canAfford || !needsRest}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 
                        px-8 py-3 rounded-lg font-bold transition-all duration-300
                        disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
            >
              <Heart className="w-5 h-5" />
              {!needsRest ? 'Teljesen Kipihent' : !canAfford ? 'Nincs Elég Arany' : 'Pihenés'}
            </button>
          </div>
        </div>

        {/* Tavern Stories */}
        <div className="bg-black/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">Utazók Meséi</h3>
          <div className="space-y-4">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h4 className="font-bold text-white mb-2">🗡️ Az Elveszett Penge</h4>
              <p className="text-gray-300 text-sm">
                "Hallottam suttogásokat egy ősi kardról, ami a legmélyebb börtönökben rejtőzik. 
                Azt mondják, éteri fénnyel ragyog és át tudja vágni a legerősebb páncélt is."
              </p>
            </div>
            
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h4 className="font-bold text-white mb-2">🏰 A Sárkány Kincse</h4>
              <p className="text-gray-300 text-sm">
                "Messze északon egy sárkány odúja található, tele elképzelhetetlen kincsekkel. 
                De vigyázz, sok bátor lélek próbálkozott már, de senki sem tért vissza."
              </p>
            </div>
            
            <div className="bg-slate-700/50 rounded-lg p-4">
              <h4 className="font-bold text-white mb-2">⭐ A Prófécia</h4>
              <p className="text-gray-300 text-sm">
                "A régi tekercsek egy kiválasztott hősről beszélnek, aki egyesíti a birodalmat. 
                Te lehetsz az, utazó? Csak az idő fogja megmondani."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}