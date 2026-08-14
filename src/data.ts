import { Product, Store } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'coke-original',
    name: 'Coca-Cola® Original Taste',
    tagline: 'Real Taste. Real Magic.',
    description: 'Great taste, refreshing since 1886. The iconic soft drink enjoyed all over the world, bringing moments of real magic to your daily life.',
    price: 1.89,
    category: 'beverage',
    image: 'classic',
    color: '#F40009', // Classic Coca-Cola Red
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle', '1.25L Bottle', '2L Bottle'],
    ingredients: 'Carbonated Water, Sugar, Color (Caramel E150d), Acid (Phosphoric Acid), Natural Flavorings Including Caffeine.',
    nutrition: {
      calories: '139 kcal',
      totalFat: '0g',
      sodium: '0.05g',
      totalCarb: '35g',
      sugars: '35g',
      protein: '0g'
    },
    rating: 4.9
  },
  {
    id: 'coke-zero',
    name: 'Coca-Cola® Zero Sugar',
    tagline: 'Zero Calories. Great Coke Taste.',
    description: 'The perfect balance of iconic Coca-Cola taste with zero sugar and zero calories. Crafted for those who love the classic flavor without the compromise.',
    price: 1.89,
    category: 'beverage',
    image: 'zero',
    color: '#111111', // Matte Black
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle', '1L Bottle', '1.75L Bottle'],
    ingredients: 'Carbonated Water, Color (Caramel E150d), Acid (Phosphoric Acid), Sweeteners (Aspartame, Acesulfame K), Natural Flavorings Including Caffeine, Acidity Regulator (Sodium Citrate).',
    nutrition: {
      calories: '0 kcal',
      totalFat: '0g',
      sodium: '0.02g',
      totalCarb: '0g',
      sugars: '0g',
      protein: '0g'
    },
    rating: 4.8
  },
  {
    id: 'coke-vanilla',
    name: 'Coca-Cola® Vanilla',
    tagline: 'A Smooth, Creamy Twist.',
    description: 'The delicious, refreshing flavor of Coca-Cola combined with a smooth, sweet, and aromatic hint of natural vanilla for an ultra-smooth feeling.',
    price: 1.99,
    category: 'beverage',
    image: 'vanilla',
    color: '#D2B48C', // Cream Vanilla Gold
    textColor: 'text-[#5C3A21]',
    sizes: ['330ml Can', '500ml Bottle'],
    ingredients: 'Carbonated Water, Sugar, Color (Caramel E150d), Acid (Phosphoric Acid), Natural Flavorings Including Caffeine, Vanilla Flavoring.',
    nutrition: {
      calories: '144 kcal',
      totalFat: '0g',
      sodium: '0.05g',
      totalCarb: '36.3g',
      sugars: '36.3g',
      protein: '0g'
    },
    rating: 4.7
  },
  {
    id: 'diet-coke',
    name: 'Diet Coke®',
    tagline: 'Light and Refreshing.',
    description: 'A crisp, lighter taste with zero sugar and no calories. Celebrated for its unique, snappy flavor and stylish attitude, Diet Coke is a classic choice.',
    price: 1.79,
    category: 'beverage',
    image: 'diet',
    color: '#8E9AA6', // Metallic Silver
    textColor: 'text-[#F40009]',
    sizes: ['330ml Can', '500ml Bottle', '2L Bottle'],
    ingredients: 'Carbonated Water, Color (Caramel E150d), Sweeteners (Aspartame, Acesulfame K), Natural Flavorings Including Caffeine, Acid (Phosphoric Acid, Citric Acid).',
    nutrition: {
      calories: '0.6 kcal',
      totalFat: '0g',
      sodium: '0.02g',
      totalCarb: '0g',
      sugars: '0g',
      protein: '0g'
    },
    rating: 4.6
  },
  {
    id: 'coke-cherry',
    name: 'Coca-Cola® Cherry',
    tagline: 'Vibrant Cherry Sensation.',
    description: 'The original Coca-Cola formula layered with a sweet, juicy cherry fruit flavor. It is a bold, energetic, and highly dynamic beverage twist.',
    price: 1.99,
    category: 'beverage',
    image: 'cherry',
    color: '#5C061E', // Rich Cherry Maroon
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle'],
    ingredients: 'Carbonated Water, Sugar, Color (Caramel E150d), Acid (Phosphoric Acid), Natural Flavorings Including Caffeine, Cherry Flavoring.',
    nutrition: {
      calories: '142 kcal',
      totalFat: '0g',
      sodium: '0.05g',
      totalCarb: '35.8g',
      sugars: '35.8g',
      protein: '0g'
    },
    rating: 4.8
  },
  {
    id: 'sprite',
    name: 'Sprite® Lemon-Lime',
    tagline: 'Obey Your Thirst.',
    description: 'Crisp, clean, and extremely refreshing. This clear, caffeine-free lemon and lime flavored carbonated beverage delivers a sharp and cold thirst-quenching punch.',
    price: 1.89,
    category: 'beverage',
    image: 'sprite',
    color: '#008B45', // Bright Emerald Green
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle', '2L Bottle'],
    ingredients: 'Carbonated Water, Sugar, Acid (Citric Acid), Acidity Regulator (Sodium Citrate), Natural Lemon and Lime Flavorings.',
    nutrition: {
      calories: '115 kcal',
      totalFat: '0g',
      sodium: '0.08g',
      totalCarb: '29g',
      sugars: '29g',
      protein: '0g'
    },
    rating: 4.7
  },
  {
    id: 'fanta',
    name: 'Fanta® Orange',
    tagline: 'Vibrant and Fruity.',
    description: 'Made with 100% natural orange flavors and real fruit juice. Its bold, bubbly, and fruity orange sensation brings color and playfulness to any moment.',
    price: 1.89,
    category: 'beverage',
    image: 'fanta',
    color: '#FF6F00', // Sparkling Orange
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle', '2L Bottle'],
    ingredients: 'Carbonated Water, Orange Juice from Concentrate (5%), Sugar, Citric Acid, Natural Orange Flavorings, Antioxidant (Ascorbic Acid), Color (Carotenes).',
    nutrition: {
      calories: '135 kcal',
      totalFat: '0g',
      sodium: '0.04g',
      totalCarb: '33g',
      sugars: '33g',
      protein: '0g'
    },
    rating: 4.6
  },
  {
    id: 'coke-zero-cherry',
    name: 'Coca-Cola® Zero Sugar Cherry',
    tagline: 'Great Cherry Flavor, Zero Sugar.',
    description: 'All the juicy sweetness of cherry-infused Coca-Cola, completely sugar-free. A bold, modern sensation designed for zero calorie refreshment.',
    price: 1.89,
    category: 'beverage',
    image: 'zero-cherry',
    color: '#2D0A1C', // Dark Black Cherry
    textColor: 'text-white',
    sizes: ['330ml Can', '500ml Bottle'],
    ingredients: 'Carbonated Water, Acid (Phosphoric Acid), Color (Caramel E150d), Sweeteners (Aspartame, Acesulfame K), Natural Flavorings Including Caffeine, Acidity Regulator (Sodium Citrate).',
    nutrition: {
      calories: '0.8 kcal',
      totalFat: '0g',
      sodium: '0.02g',
      totalCarb: '0g',
      sugars: '0g',
      protein: '0g'
    },
    rating: 4.8
  }
];

export const CREATIONS_PRODUCTS: Product[] = [
  {
    id: 'creations-y3000',
    name: 'Coca-Cola® Y3000 Zero Sugar',
    tagline: 'Taste the Future. Today.',
    description: 'Co-created with artificial intelligence, Y3000 offers a glimpse into what the future tastes like. An optimistic, vibrant blend of fantasy flavors.',
    price: 2.49,
    category: 'creation',
    image: 'y3000',
    color: '#8A2BE2', // Electric Purple
    textColor: 'text-white',
    sizes: ['250ml Sleek Can'],
    ingredients: 'Carbonated Water, Acid (Citric Acid), Color (Caramel E150d), Future-Flavor Compound, Sweeteners (Acesulfame K, Sucralose).',
    nutrition: {
      calories: '0 kcal',
      totalFat: '0g',
      sodium: '0.03g',
      totalCarb: '0g',
      sugars: '0g',
      protein: '0g'
    },
    rating: 4.9,
    isCreation: true
  },
  {
    id: 'creations-starlight',
    name: 'Coca-Cola® Starlight',
    tagline: 'Space Flavored Refreshment.',
    description: 'Our first limited edition Creation. Inspired by space travel and the warmth of a campfire, featuring a cooling sensation and cosmic starry aftertaste.',
    price: 2.49,
    category: 'creation',
    image: 'starlight',
    color: '#4B0082', // Cosmic Indigo
    textColor: 'text-pink-200',
    sizes: ['250ml Sleek Can'],
    ingredients: 'Carbonated Water, Sugar, Acid (Phosphoric Acid), Cosmic Cooling Esters, Star Extract, Natural Flavorings.',
    nutrition: {
      calories: '95 kcal',
      totalFat: '0g',
      sodium: '0.04g',
      totalCarb: '24g',
      sugars: '24g',
      protein: '0g'
    },
    rating: 4.9,
    isCreation: true
  },
  {
    id: 'creations-dreamworld',
    name: 'Coca-Cola® Dreamworld',
    tagline: 'Real Magic in Dream State.',
    description: 'Explore the limitless world of dreams. A lively, whimsical blend of tropical notes combined with the familiar taste of Coca-Cola.',
    price: 2.49,
    category: 'creation',
    image: 'dreamworld',
    color: '#00D2FF', // Dream Cyan
    textColor: 'text-slate-900',
    sizes: ['250ml Sleek Can'],
    ingredients: 'Carbonated Water, Sugar, Color (Caramel E150d), Acid (Phosphoric Acid), Dream State Extracts, Natural Flavors.',
    nutrition: {
      calories: '98 kcal',
      totalFat: '0g',
      sodium: '0.04g',
      totalCarb: '25g',
      sugars: '25g',
      protein: '0g'
    },
    rating: 4.8,
    isCreation: true
  }
];

export const MERCHANDISE = [
  {
    id: 'merch-jacket',
    name: 'Coca-Cola® Heritage Wool Varsity Jacket',
    tagline: 'Classic American Heritage.',
    description: 'Heavyweight wool varsity jacket with classic Coca-Cola script embroidery on back. Genuine leather sleeves, premium red satin lining.',
    price: 189.00,
    category: 'merchandise',
    image: 'jacket',
    color: '#F40009',
    textColor: 'text-white',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    ingredients: '80% Premium Melton Wool, 20% Genuine Calf Leather, Satin Lining.',
    nutrition: { calories: 'N/A', totalFat: 'N/A', sodium: 'N/A', totalCarb: 'N/A', sugars: 'N/A', protein: 'N/A' },
    rating: 5.0
  },
  {
    id: 'merch-glass',
    name: 'Coca-Cola® Signature Georgia Green Glass Set',
    tagline: 'The Authentic Vessel.',
    description: 'Set of 4 vintage Georgia Green contour glasses. Embossed with classic branding, molded to fit comfortably in hand.',
    price: 24.99,
    category: 'merchandise',
    image: 'glasses',
    color: '#A2C2A8', // Georgia Green
    textColor: 'text-slate-900',
    sizes: ['4-pack (460ml per glass)'],
    ingredients: '100% Recyclable Silica Soda-Lime Glass, Georgia Green Dye.',
    nutrition: { calories: 'N/A', totalFat: 'N/A', sodium: 'N/A', totalCarb: 'N/A', sugars: 'N/A', protein: 'N/A' },
    rating: 4.9
  },
  {
    id: 'merch-cooler',
    name: 'Coca-Cola® Vintage 1950s Steel Retro Cooler',
    tagline: 'Retro Coolness, Reimagined.',
    description: 'Solid metal shell retro cooling chest with integrated bottle opener and leak-proof drainage. Keeps your Cokes ice-cold for 36 hours.',
    price: 99.00,
    category: 'merchandise',
    image: 'cooler',
    color: '#F40009',
    textColor: 'text-white',
    sizes: ['18-Liter Capacity'],
    ingredients: 'Reinforced Stainless Steel, Polyurethane Insulating Core, Retro Powder Coat.',
    nutrition: { calories: 'N/A', totalFat: 'N/A', sodium: 'N/A', totalCarb: 'N/A', sugars: 'N/A', protein: 'N/A' },
    rating: 4.9
  }
];

export const STORES: Store[] = [
  {
    id: 'store-1',
    name: 'Coca-Cola Store London',
    address: '95-97 Wardour St, Soho',
    city: 'London',
    postcode: 'W1F 0UA',
    distance: '0.4 miles away',
    coordinates: { x: 42, y: 35 },
    phone: '+44 20 7434 2200',
    hours: '10:00 AM - 8:00 PM'
  },
  {
    id: 'store-2',
    name: 'Selfridges Foodhall',
    address: '400 Oxford St, Marylebone',
    city: 'London',
    postcode: 'W1A 1AB',
    distance: '1.2 miles away',
    coordinates: { x: 30, y: 50 },
    phone: '+44 800 123400',
    hours: '09:30 AM - 09:00 PM'
  },
  {
    id: 'store-3',
    name: 'Harrods Refreshment Zone',
    address: '87-135 Brompton Rd, Knightsbridge',
    city: 'London',
    postcode: 'SW1X 7XL',
    distance: '2.5 miles away',
    coordinates: { x: 55, y: 70 },
    phone: '+44 20 7730 1234',
    hours: '10:00 AM - 09:00 PM'
  },
  {
    id: 'store-4',
    name: 'The Brunswick Super Store',
    address: 'Brunswick Centre, Bloomsbury',
    city: 'London',
    postcode: 'WC1N 1BS',
    distance: '1.8 miles away',
    coordinates: { x: 70, y: 20 },
    phone: '+44 20 7837 1122',
    hours: '08:00 AM - 11:00 PM'
  }
];

export const DISCOVER_ITEMS = [
  {
    id: 'disc-creations',
    category: 'Innovation',
    title: 'Coca-Cola Creations: Flashing the Frontiers of Taste',
    description: 'How AI and custom gaming algorithms designed our wildest flavor launches yet.',
    image: 'creations-grid',
    size: 'lg', // occupying large width
    color: 'bg-indigo-950 text-indigo-100',
    tag: 'LIMITED EDITION'
  },
  {
    id: 'disc-music',
    category: 'Coke Studio',
    title: 'Coke Studio Live: Connecting Sound Globally',
    description: 'Listen to cross-border artist collaborations breaking digital streams globally.',
    image: 'music-grid',
    size: 'md',
    color: 'bg-red-950 text-red-100',
    tag: 'MUSIC'
  },
  {
    id: 'disc-sport',
    category: 'Athletics',
    title: 'Refreshing the Fields of Dreams',
    description: 'Our ongoing legacy backing global tournament hydration and athlete initiatives.',
    image: 'sport-grid',
    size: 'sm',
    color: 'bg-emerald-950 text-emerald-100',
    tag: 'SPORTS'
  },
  {
    id: 'disc-sustain',
    category: 'Ecology',
    title: 'A World Without Waste by 2030',
    description: 'Pioneering plant-based PET and 100% circular aluminum closed loops in Europe.',
    image: 'sustain-grid',
    size: 'md',
    color: 'bg-[#0f1f1a] text-emerald-300',
    tag: 'SUSTAINABILITY'
  },
  {
    id: 'disc-history',
    category: 'History',
    title: '140 Years of Sparkling Archives',
    description: 'Step into the vault of the iconic contour bottle shape and vintage holiday ads.',
    image: 'history-grid',
    size: 'sm',
    color: 'bg-stone-900 text-stone-200',
    tag: 'CULTURE'
  }
];
