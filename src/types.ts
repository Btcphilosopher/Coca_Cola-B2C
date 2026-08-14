export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: 'beverage' | 'merchandise' | 'creation' | 'limited';
  image: string; // Dynamic high-fidelity CSS representation or SVG illustration
  color: string; // Dominant brand color (e.g., brand red, black, dark purple, orange)
  textColor: string; // Complementary text color (e.g., text-white)
  sizes: string[];
  ingredients: string;
  nutrition: {
    calories: string;
    totalFat: string;
    sodium: string;
    totalCarb: string;
    sugars: string;
    protein: string;
  };
  rating: number;
  isCreation?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  customization?: {
    name: string;
    message: string;
    color: string;
    occasion: string;
  };
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  postcode: string;
  distance: string;
  coordinates: { x: number; y: number }; // Simulated map layout coords
  phone: string;
  hours: string;
}

export interface CustomBottle {
  name: string;
  message: string;
  accentColor: string;
  occasion: string;
}
