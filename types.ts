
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

export enum Filling {
  CHICKEN = 'Chicken',
  BEEF = 'Beef'
}
