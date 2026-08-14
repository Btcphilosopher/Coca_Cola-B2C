import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { ProductImage } from './ProductImage';
import { ShoppingBag, Eye, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface FeaturedProductsProps {
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  onQuickView,
  onAddToBag
}) => {
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);

  return (
    <section id="products" className="py-16 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header bar matching image.png */}
        <div className="flex items-end justify-between mb-10 border-b border-gray-100 pb-4">
          <div className="text-left">
            <span className="text-[10px] font-black tracking-[0.25em] text-red-600 uppercase">
              COLLECTION
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black mt-1">
              Featured Products
            </h2>
          </div>
          
          <button 
            onClick={() => {
              const el = document.getElementById('shop');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-black tracking-widest text-red-600 hover:text-black uppercase flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>View All Products</span>
            <span className="text-sm">›</span>
          </button>
        </div>

        {/* Responsive horizontal scrollable / grid layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-y-12 gap-x-4">
          {PRODUCTS.map((product, index) => {
            const isAnyHovered = hoveredProductId !== null;
            const isSelfHovered = hoveredProductId === product.id;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredProductId(product.id)}
                onMouseLeave={() => setHoveredProductId(null)}
                className={`flex flex-col items-center text-center transition-all duration-300 ${
                  isAnyHovered && !isSelfHovered ? 'opacity-40 blur-[0.5px]' : 'opacity-100'
                }`}
              >
                {/* Bottle canvas/SVG area */}
                <div className="relative w-full aspect-[1/2.2] flex items-center justify-center p-3">
                  
                  {/* Outer glow ring on hover */}
                  {isSelfHovered && (
                    <motion.div
                      layoutId="productGlow"
                      className="absolute inset-0 rounded-3xl bg-gradient-to-b from-red-50/40 via-red-50/20 to-transparent -z-10 shadow-lg shadow-red-500/5"
                      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    />
                  )}

                  <ProductImage
                    type={product.image}
                    isHovered={isSelfHovered}
                    enableFloat={isSelfHovered}
                    className="w-full h-full max-h-[170px]"
                  />

                  {/* Fast Action Overlay pills inside the bounds */}
                  {isSelfHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-0 flex gap-1.5 z-20"
                    >
                      <button
                        onClick={() => onQuickView(product)}
                        aria-label="Quick View"
                        className="p-2 bg-white text-black hover:bg-red-600 hover:text-white rounded-full shadow-lg border border-gray-100 transition-all cursor-pointer"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        onClick={() => onAddToBag(product)}
                        aria-label="Add to Bag"
                        className="p-2 bg-red-600 text-white hover:bg-black rounded-full shadow-lg transition-all cursor-pointer"
                      >
                        <ShoppingBag size={13} />
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Info Text Stack matching reference image */}
                <div className="mt-4 flex flex-col items-center">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={9} fill={idx < Math.floor(product.rating) ? 'currentColor' : 'none'} strokeWidth={1.5} />
                    ))}
                    <span className="text-[8px] font-black text-gray-400 ml-1">{product.rating}</span>
                  </div>

                  <h3 className="text-xs font-black text-gray-900 tracking-tight leading-snug mt-1.5 max-w-[110px] truncate-2-lines">
                    {product.name.replace('®', '')}
                  </h3>
                  
                  <span className="text-[10px] font-bold text-gray-400 mt-0.5">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Quick Help/Promo Tiles Footer Bar matching image.png */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-gray-100 pt-10">
          {[
            {
              icon: '📍',
              title: 'Find a Store',
              desc: 'Locate Coca-Cola near you',
              action: () => {
                const el = document.getElementById('store-finder');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            },
            {
              icon: '🏷️',
              title: 'Shop Online',
              desc: 'Enjoy your favorites delivered',
              action: () => {
                const el = document.getElementById('shop');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            },
            {
              icon: '🎁',
              title: 'Rewards',
              desc: 'Unlock exclusive offers and rewards',
              action: () => alert('Welcome to Coca-Cola Rewards! Create an account to log loyalty codes.')
            },
            {
              icon: '✉️',
              title: 'Stay Inspired',
              desc: 'Sign up for news and special offers',
              action: () => {
                const el = document.getElementById('footer-newsletter');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }
          ].map((promo, idx) => (
            <button
              key={idx}
              onClick={promo.action}
              className="flex items-start gap-3.5 p-4 bg-gray-50 hover:bg-red-50/50 hover:border-red-100 border border-transparent rounded-2xl transition-all text-left cursor-pointer group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform">{promo.icon}</span>
              <div>
                <h4 className="text-xs font-black text-black group-hover:text-red-600 transition-colors">
                  {promo.title}
                </h4>
                <p className="text-[10px] font-semibold text-gray-500 mt-0.5 leading-snug">
                  {promo.desc}
                </p>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
