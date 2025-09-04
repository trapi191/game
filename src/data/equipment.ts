import { Equipment } from '../contexts/GameContext';

export const marketplaceItems: Equipment[] = [
  // Weapons
  {
    id: 'iron_sword',
    name: 'Vas Kard',
    type: 'weapon',
    attack: 12,
    value: 50,
    rarity: 'common',
  },
  {
    id: 'steel_blade',
    name: 'Acél Penge',
    type: 'weapon',
    attack: 18,
    value: 120,
    rarity: 'uncommon',
  },
  {
    id: 'enchanted_sword',
    name: 'Bűvös Hosszúkard',
    type: 'weapon',
    attack: 25,
    value: 300,
    rarity: 'rare',
  },
  {
    id: 'flame_sword',
    name: 'Lánghozó',
    type: 'weapon',
    attack: 35,
    value: 600,
    rarity: 'epic',
  },
  
  // Armor
  {
    id: 'leather_armor',
    name: 'Bőr Páncél',
    type: 'armor',
    defense: 8,
    value: 40,
    rarity: 'common',
  },
  {
    id: 'chainmail',
    name: 'Láncing Mellény',
    type: 'armor',
    defense: 15,
    value: 100,
    rarity: 'uncommon',
  },
  {
    id: 'plate_armor',
    name: 'Acél Lemez Páncél',
    type: 'armor',
    defense: 22,
    value: 250,
    rarity: 'rare',
  },
  {
    id: 'dragon_armor',
    name: 'Sárkánypikkely Páncél',
    type: 'armor',
    defense: 30,
    value: 500,
    rarity: 'epic',
  },
  
  // Shields
  {
    id: 'wooden_shield',
    name: 'Fa Pajzs',
    type: 'shield',
    defense: 5,
    value: 25,
    rarity: 'common',
  },
  {
    id: 'iron_shield',
    name: 'Vas Pajzs',
    type: 'shield',
    defense: 10,
    value: 75,
    rarity: 'uncommon',
  },
  {
    id: 'tower_shield',
    name: 'Torony Pajzs',
    type: 'shield',
    defense: 18,
    value: 200,
    rarity: 'rare',
  },
  
  // Accessories
  {
    id: 'strength_ring',
    name: 'Erő Gyűrűje',
    type: 'accessory',
    attack: 8,
    value: 150,
    rarity: 'uncommon',
  },
  {
    id: 'protection_amulet',
    name: 'Védelem Amulett',
    type: 'accessory',
    defense: 12,
    value: 180,
    rarity: 'rare',
  },
];