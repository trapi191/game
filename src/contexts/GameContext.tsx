import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Character {
  name: string;
  level: number;
  experience: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  strength: number;
  defense: number;
  agility: number;
  intelligence: number;
  gold: number;
}

export interface Equipment {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'shield' | 'accessory';
  attack?: number;
  defense?: number;
  value: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

export interface Enemy {
  id: string;
  name: string;
  level: number;
  health: number;
  maxHealth: number;
  attack: number;
  defense: number;
  experience: number;
  gold: number;
}

interface GameState {
  character: Character;
  inventory: Equipment[];
  equippedItems: { [key in Equipment['type']]?: Equipment };
  currentView: string;
  inCombat: boolean;
  currentEnemy: Enemy | null;
  combatLog: string[];
}

type GameAction =
  | { type: 'SET_VIEW'; payload: string }
  | { type: 'START_COMBAT'; payload: Enemy }
  | { type: 'END_COMBAT' }
  | { type: 'ATTACK'; payload: { damage: number; enemyDamage: number } }
  | { type: 'GAIN_EXPERIENCE'; payload: number }
  | { type: 'GAIN_GOLD'; payload: number }
  | { type: 'BUY_EQUIPMENT'; payload: Equipment }
  | { type: 'EQUIP_ITEM'; payload: Equipment }
  | { type: 'UNEQUIP_ITEM'; payload: Equipment['type'] }
  | { type: 'REST' }
  | { type: 'TRAIN_STAT'; payload: { stat: string; cost: number } }
  | { type: 'ADD_COMBAT_LOG'; payload: string };

const initialState: GameState = {
  character: {
    name: 'Hős',
    level: 1,
    experience: 0,
    health: 100,
    maxHealth: 100,
    mana: 50,
    maxMana: 50,
    strength: 10,
    defense: 8,
    agility: 7,
    intelligence: 6,
    gold: 100,
  },
  inventory: [],
  equippedItems: {},
  currentView: 'town',
  inCombat: false,
  currentEnemy: null,
  combatLog: [],
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    
    case 'START_COMBAT':
      return {
        ...state,
        inCombat: true,
        currentEnemy: action.payload,
        combatLog: [`Combat begins against ${action.payload.name}!`],
        currentView: 'combat',
      };
    
    case 'END_COMBAT':
      return {
        ...state,
        inCombat: false,
        currentEnemy: null,
        combatLog: [],
      };
    
    case 'ATTACK': {
      const enemy = state.currentEnemy;
      if (!enemy) return state;
      
      const updatedEnemy = {
        ...enemy,
        health: Math.max(0, enemy.health - action.payload.damage),
      };
      
      const character = {
        ...state.character,
        health: Math.max(0, state.character.health - action.payload.enemyDamage),
      };
      
      return {
        ...state,
        character,
        currentEnemy: updatedEnemy,
      };
    }
    
    case 'GAIN_EXPERIENCE': {
      const newExp = state.character.experience + action.payload;
      const newLevel = Math.floor(newExp / 100) + 1;
      const leveledUp = newLevel > state.character.level;
      
      return {
        ...state,
        character: {
          ...state.character,
          experience: newExp,
          level: newLevel,
          maxHealth: leveledUp ? state.character.maxHealth + 20 : state.character.maxHealth,
          health: leveledUp ? state.character.maxHealth + 20 : state.character.health,
          maxMana: leveledUp ? state.character.maxMana + 10 : state.character.maxMana,
          mana: leveledUp ? state.character.maxMana + 10 : state.character.mana,
        },
      };
    }
    
    case 'GAIN_GOLD':
      return {
        ...state,
        character: {
          ...state.character,
          gold: state.character.gold + action.payload,
        },
      };
    
    case 'BUY_EQUIPMENT':
      return {
        ...state,
        character: {
          ...state.character,
          gold: state.character.gold - action.payload.value,
        },
        inventory: [...state.inventory, action.payload],
      };
    
    case 'EQUIP_ITEM': {
      const unequippedItems = state.equippedItems[action.payload.type]
        ? [...state.inventory, state.equippedItems[action.payload.type]!]
        : state.inventory;
      
      return {
        ...state,
        inventory: unequippedItems.filter(item => item.id !== action.payload.id),
        equippedItems: {
          ...state.equippedItems,
          [action.payload.type]: action.payload,
        },
      };
    }
    
    case 'UNEQUIP_ITEM':
      const item = state.equippedItems[action.payload];
      if (!item) return state;
      
      return {
        ...state,
        inventory: [...state.inventory, item],
        equippedItems: {
          ...state.equippedItems,
          [action.payload]: undefined,
        },
      };
    
    case 'REST':
      return {
        ...state,
        character: {
          ...state.character,
          health: state.character.maxHealth,
          mana: state.character.maxMana,
        },
      };
    
    case 'TRAIN_STAT': {
      const { stat, cost } = action.payload;
      return {
        ...state,
        character: {
          ...state.character,
          gold: state.character.gold - cost,
          [stat]: (state.character as any)[stat] + 1,
        },
      };
    }
    
    case 'ADD_COMBAT_LOG':
      return {
        ...state,
        combatLog: [...state.combatLog, action.payload],
      };
    
    default:
      return state;
  }
}

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}