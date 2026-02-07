
export interface CateringRequest {
  name: string;
  email: string;
  phone: string;
  date: string;
  eventSize: number;
  chickenCount: number;
  beefCount: number;
  notes: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  /** CSS object-position for the image (e.g. "center 35%") */
  imagePosition?: string;
}

/** Placeholder structure for nutrition facts; values filled when recipes are added */
export interface NutritionFacts {
  servingSize: string;
  servingsPerItem: number;
  calories: number | null;
  totalFatG: number | null;
  saturatedFatG: number | null;
  transFatG: number | null;
  cholesterolMg: number | null;
  sodiumMg: number | null;
  totalCarbG: number | null;
  dietaryFiberG: number | null;
  totalSugarsG: number | null;
  proteinG: number | null;
}

export enum Filling {
  CHICKEN = 'Chicken',
  BEEF = 'Beef'
}
