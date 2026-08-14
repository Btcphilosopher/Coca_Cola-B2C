import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { MERCHANDISE, PRODUCTS } from '../data';
import { ProductImage } from './ProductImage';
import { ShoppingBag, Eye, Star, Heart, Check } from 'lucide-react';
import { audioService } from '../lib/audio';

interface ShopProps {
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export const Shop: React.FC<ShopProps> = ({ onQuickView, onAddToBag }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'beverages' | 'merch'>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const toggleFavorite = (id: string) => {
    audioService.playClick();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleShopAdd = (product: Product) => {
    onAddToBag(product);
    setAddedProductId(product.id);
    // play pop synth
    audioService.playPop();
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  // Combine beverages and merch
  const combinedProducts = [
    ...PRODUCTS.map(p => ({ ...p, storeCategory: 'beverages' } as Product & { storeCategory: string })),
    ...MERCHANDISE.map(p => ({ ...p, storeCategory: 'merch' } as Product & { storeCategory: string }))
  ];

  const filteredItems = combinedProducts.filter(item => {
    if (activeCategory === 'all') return true;
    return item.storeCategory === activeCategory;
  });

  return (
    <section id="shop" className="py-20 bg-gray-50 border-b border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-[10px] font-black tracking-[0.3em] text-red-600 uppercase">
            COCA-COLA STORE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-1">
            Lifestyle & Refreshments
          </h2>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed font-semibold">
            Collect authentic nostalgia pieces, high-end wool varsity jackets, signature glassware, and custom curated beverage packs delivered cold to your door.
          </p>

          {/* Category Filter Pills */}
          <div className="flex justify-center gap-2 mt-8">
            {[
              { id: 'all', label: 'All Items' },
              { id: 'beverages', label: 'Beverages' },
              { id: 'merch', label: 'Collectibles' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id as any);
                  audioService.playClick();
                }}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/10'
                    : 'bg-white hover:bg-gray-150 text-gray-700 border border-gray-150'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredItems.map((product, index) => {
            const isFav = favorites.includes(product.id);
            const isAddedJustNow = addedProductId === product.id;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="group bg-white rounded-3xl border border-gray-150 hover:border-red-300 p-5 flex flex-col justify-between transition-all hover:shadow-2xl relative"
              >
                
                {/* Upper thumbnail stage */}
                <div className="relative w-full aspect-[1/1.2] flex items-center justify-center p-6 bg-gradient-to-b from-gray-50/50 to-gray-100/30 rounded-2xl overflow-hidden">
                  
                  {/* Category Tag overlay */}
                  <span className="absolute top-3 left-3 bg-stone-900/5 text-[8px] font-black text-stone-600 px-2 py-0.5 rounded-full uppercase">
                    {product.storeCategory === 'merch' ? 'Heritage' : 'Beverage'}
                  </span>

                  {/* Favorite Heart Toggle */}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 p-1.5 bg-white border border-gray-100 hover:border-red-100 rounded-full text-gray-400 hover:text-red-600 transition-all cursor-pointer z-10"
                  >
                    <Heart size={14} fill={isFav ? '#DC2626' : 'none'} stroke={isFav ? '#DC2626' : 'currentColor'} />
                  </button>

                  {/* Vector Illustration Stage */}
                  {product.storeCategory === 'merch' ? (
                    // Stylized Custom illustrations for varsity jacket or Georgian glass or retrograde cooler
                    <div className="w-full h-full flex items-center justify-center relative">
                      {product.id === 'merch-jacket' && (
                        <div className="w-24 h-24 rounded-full bg-red-600 border-4 border-white shadow-lg flex items-center justify-center text-white font-bold font-serif text-3xl group-hover:scale-110 transition-transform">
                          C
                        </div>
                      )}
                      {product.id === 'merch-glass' && (
                        <div className="w-20 h-24 bg-gradient-to-b from-teal-50 to-emerald-100/40 rounded-b-3xl border-2 border-teal-200/50 relative flex flex-col justify-end p-2 shadow group-hover:scale-105 transition-transform">
                          <span className="text-[10px] font-bold text-teal-600 font-serif mb-1">Coke</span>
                        </div>
                      )}
                      {product.id === 'merch-cooler' && (
                        <div className="w-24 h-20 bg-red-600 rounded-xl border border-red-700 shadow-md relative flex flex-col justify-between p-2 text-white font-bold uppercase group-hover:scale-105 transition-transform">
                          <span className="text-[7px] border-b border-red-500 pb-0.5">Retro</span>
                          <span className="text-[10px] font-serif tracking-widest text-center">Coke</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <ProductImage
                      type={product.image}
                      isHovered={false}
                      enableFloat={true}
                      className="w-full h-full max-h-[160px] group-hover:scale-105 transition-transform"
                    />
                  )}

                  {/* Desktop Hover Quick Utilities */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => onQuickView(product)}
                      className="px-4 py-2 bg-white hover:bg-black hover:text-white rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Eye size={12} />
                      <span>Details</span>
                    </button>
                  </div>

                </div>

                {/* Information block */}
                <div className="mt-5 text-left space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} size={10} fill={idx < Math.floor(product.rating) ? 'currentColor' : 'none'} strokeWidth={1.5} />
                      ))}
                    </div>

                    <h3 className="text-sm font-black text-black tracking-tight leading-snug mt-1 truncate-2-lines">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-medium leading-normal mt-1 truncate-2-lines">
                      {product.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 mt-auto">
                    <span className="text-xs font-black text-black">
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() => handleShopAdd(product)}
                      disabled={isAddedJustNow}
                      className={`px-4 py-2 rounded-full font-extrabold text-[10px] tracking-wider uppercase transition-all flex items-center gap-1 cursor-pointer ${
                        isAddedJustNow
                          ? 'bg-emerald-600 text-white shadow-none'
                          : 'bg-red-600 text-white hover:bg-black shadow-md shadow-red-600/10'
                      }`}
                    >
                      {isAddedJustNow ? <Check size={11} /> : <ShoppingBag size={11} />}
                      <span>{isAddedJustNow ? "Added" : "Add to bag"}</span>
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
