
import React from 'react';
import { MenuItem, NutritionFacts } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'beef-empanada',
    name: 'Empanadilla de Carne',
    description: 'Ground beef con recado criollo—sofrito, aceitunas, y sazón Boricua. Hand-pressed, golden, just like Abuela\'s.',
    price: 4.00,
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Empanadas_de_carne%2C_2006.jpg'
  },
  {
    id: 'chicken-empanada',
    name: 'Empanadilla de Pollo',
    description: 'Pollo desmenuzado en sofrito con tomate, pimientos y cebolla. Sazón de la Isla en every bite.',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1619926340139-9a2e2245a64e?auto=format&fit=crop&q=80&w=800',
    imagePosition: 'center 75%',
  }
];

/** Nutrition facts per menu item; values TBD when recipes are finalized */
export const NUTRITION_FACTS: Record<string, NutritionFacts> = {
  'beef-empanada': {
    servingSize: '1 empanada',
    servingsPerItem: 1,
    calories: null,
    totalFatG: null,
    saturatedFatG: null,
    transFatG: null,
    cholesterolMg: null,
    sodiumMg: null,
    totalCarbG: null,
    dietaryFiberG: null,
    totalSugarsG: null,
    proteinG: null,
  },
  'chicken-empanada': {
    servingSize: '1 empanada',
    servingsPerItem: 1,
    calories: null,
    totalFatG: null,
    saturatedFatG: null,
    transFatG: null,
    cholesterolMg: null,
    sodiumMg: null,
    totalCarbG: null,
    dietaryFiberG: null,
    totalSugarsG: null,
    proteinG: null,
  },
};

export const BRAND = {
  name: "Ev's Empanadas",
  slogan: "Just like Abuela used to make it",
  tagline: "Sabor Boricua · Hecho con amor",
  colors: {
    red: '#ED1C24',
    blue: '#002147',
    white: '#FFFFFF'
  }
};
