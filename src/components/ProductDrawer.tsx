import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { ProductImage } from './ProductImage';
import { X, Sparkles, MapPin, ShoppingBag, Plus, Minus, ShieldAlert } from 'lucide-react';
import { audioService } from '../lib/audio';

interface ProductDrawerProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
}

export const ProductDrawer: React.FC<ProductDrawerProps> = ({
  product,
  onClose,
  onAddToBag
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isFlying, setIsFlying] = useState(false);
  const [rotation, setRotation] = useState(0);

  // Initialize size once product lands
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'Default');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
      audioService.playClick();
    }
  };

  const handleIncrease = () => {
    setQuantity(prev => prev + 1);
    audioService.playClick();
  };

  const handleAddWithMagic = () => {
    setIsFlying(true);
    audioService.playPop(); // Synthesizing pop clink chime on magic add
    setTimeout(() => {
      audioService.playSuccess();
    }, 250);

    // End flying animation and register addition
    setTimeout(() => {
      setIsFlying(false);
      onAddToBag(product, quantity);
    }, 850);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end select-none">
        
        {/* Backdrop Shadow Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.65 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black backdrop-blur-sm cursor-pointer"
        />

        {/* The Sliding Main Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 24, stiffness: 220 }}
          className="relative w-full max-w-2xl h-full bg-white text-black shadow-2xl flex flex-col z-10"
        >
          {/* Header Utilities */}
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-red-600 font-extrabold text-xs tracking-widest uppercase">
                DETAILS PANEL
              </span>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left Side: Product Illustration with Interactive Rotation Slider */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="relative w-full aspect-[1/2] flex items-center justify-center p-6 bg-gradient-to-b from-gray-50 to-gray-100/40 rounded-3xl">
                  
                  {/* Floating magic bottle overlay during "Add with Magic" */}
                  {isFlying && (
                    <motion.div
                      initial={{ scale: 1, x: 0, y: 0, opacity: 1 }}
                      animate={{ 
                        scale: [1, 0.4, 0.1], 
                        x: [0, 150, 220], 
                        y: [0, -400, -550], 
                        opacity: [1, 1, 0]
                      }}
                      transition={{ duration: 0.8, ease: 'easeIn' }}
                      className="absolute z-30 pointer-events-none"
                    >
                      <ProductImage type={product.image} className="w-16 h-32 filter drop-shadow-xl" />
                    </motion.div>
                  )}

                  <ProductImage
                    type={product.image}
                    isHovered={true}
                    interactiveRotation={rotation}
                    className="w-full h-full max-h-[220px]"
                  />
                </div>

                {/* Drag / Rotate Slide control to see 360-like movement */}
                <div className="w-full mt-4">
                  <label className="block text-[10px] font-bold text-gray-400 tracking-wider text-center uppercase">
                    Drag to rotate bottle ({rotation}°)
                  </label>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    value={rotation}
                    onChange={(e) => setRotation(parseInt(e.target.value))}
                    className="w-full accent-red-600 h-1 bg-gray-200 rounded-lg cursor-pointer mt-1.5"
                  />
                </div>
              </div>

              {/* Right Side: Editorial Information */}
              <div className="md:col-span-7 space-y-5 text-left">
                <div>
                  <span className="text-[10px] font-black tracking-widest text-red-600 uppercase">
                    {product.tagline}
                  </span>
                  <h3 className="text-2xl font-black text-black tracking-tight mt-1">
                    {product.name}
                  </h3>
                  <span className="text-lg font-bold text-gray-500 block mt-1">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  {product.description}
                </p>

                {/* Available Sizes Picker */}
                <div>
                  <span className="block text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-2">
                    Select Container Size
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedSize(size);
                          audioService.playClick();
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-red-600 text-white shadow-md'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ingredients details */}
                <div className="border-t border-gray-100 pt-4">
                  <span className="block text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">
                    Ingredients
                  </span>
                  <p className="text-[11px] text-gray-500 leading-normal font-semibold">
                    {product.ingredients}
                  </p>
                </div>

              </div>
            </div>

            {/* Nutrition Facts Table */}
            <div className="border border-black p-5 rounded-none font-sans text-left">
              <div className="border-b-4 border-black pb-1.5 mb-2">
                <h4 className="text-2xl font-black uppercase tracking-tight leading-none">
                  Nutrition Facts
                </h4>
                <span className="text-xs font-bold">Serving Size: {selectedSize}</span>
              </div>

              <div className="border-b border-black text-[11px] font-bold flex justify-between py-1">
                <span>Amount Per Serving</span>
              </div>

              <div className="border-b-2 border-black text-base font-black flex justify-between py-1">
                <span>Calories</span>
                <span>{product.nutrition.calories}</span>
              </div>

              <div className="space-y-1.5 mt-2 text-[11px] font-semibold">
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span><strong>Total Fat</strong> {product.nutrition.totalFat}</span>
                  <span>0%</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span><strong>Sodium</strong> {product.nutrition.sodium}</span>
                  <span>1%</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pb-1">
                  <span><strong>Total Carbohydrates</strong> {product.nutrition.totalCarb}</span>
                  <span>12%</span>
                </div>
                <div className="flex justify-between border-b border-gray-200 pl-4 pb-1">
                  <span>Sugars {product.nutrition.sugars}</span>
                  <span className="font-bold">39%</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span><strong>Protein</strong> {product.nutrition.protein}</span>
                  <span>0%</span>
                </div>
              </div>
            </div>

          </div>

          {/* Core Footer Actions and Quantities */}
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex items-center justify-between gap-4">
            
            {/* Quantity Selector */}
            <div className="flex items-center bg-white border border-gray-200 rounded-full px-3 py-1.5 shadow-sm">
              <button
                onClick={handleDecrease}
                className="p-1 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              >
                <Minus size={14} />
              </button>
              <span className="px-3.5 text-xs font-black text-black">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                className="p-1 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* CTA action with interactive flight effect */}
            <button
              onClick={handleAddWithMagic}
              disabled={isFlying}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-bold py-3.5 px-6 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-[0.98]"
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>{isFlying ? "Adding Magic..." : "Add A Little Magic"}</span>
            </button>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
