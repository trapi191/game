import React from 'react';
import { useGame } from '../contexts/GameContext';
import TownSquare from './views/TownSquare';
import Character from './views/Character';
import Arena from './views/Arena';
import Marketplace from './views/Marketplace';
import Inventory from './views/Inventory';
import Training from './views/Training';
import Tavern from './views/Tavern';
import Combat from './views/Combat';

export default function GameArea() {
  const { state } = useGame();

  if (state.inCombat) {
    return <Combat />;
  }

  switch (state.currentView) {
    case 'town':
      return <TownSquare />;
    case 'character':
      return <Character />;
    case 'arena':
      return <Arena />;
    case 'marketplace':
      return <Marketplace />;
    case 'inventory':
      return <Inventory />;
    case 'training':
      return <Training />;
    case 'tavern':
      return <Tavern />;
    default:
      return <TownSquare />;
  }
}