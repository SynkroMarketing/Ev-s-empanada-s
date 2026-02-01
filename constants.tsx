
import React from 'react';
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'beef-empanada',
    name: 'Beef Empanada (Carne)',
    description: 'Savory ground beef seasoned with traditional sofrito, olives, and Puerto Rican spices, tucked in a crispy golden shell.',
    price: 4.00,
    image: 'https://upload.wikimedia.org/wikipedia/commons/1/1c/Empanadas_de_carne%2C_2006.jpg'
  },
  {
    id: 'chicken-empanada',
    name: 'Chicken Empanada (Pollo)',
    description: 'Shredded tender chicken breast simmered in a rich tomato-based sofrito with peppers and onions.',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1619926340139-9a2e2245a64e?auto=format&fit=crop&q=80&w=800',
    imagePosition: 'center 75%',
  }
];

export const BRAND = {
  name: "Ev's Empanadas",
  slogan: "Just like how Abuela use to make it",
  colors: {
    red: '#ED1C24',
    blue: '#002147',
    white: '#FFFFFF'
  }
};
