import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { ProductImage } from './ProductImage';
import { X, Trash2, Plus, Minus, CreditCard, Sparkles, AlertCircle } from 'lucide-react';
import { audioService } from '../lib/audio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleDecrease = (item: CartItem) => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
      audioService.playClick();
    } else {
      handleRemove(item.id);
    }
  };

  const handleIncrease = (item: CartItem) => {
    onUpdateQuantity(item.id, item.quantity + 1);
    audioService.playClick();
  };

  const handleRemove = (id: string) => {
    onRemoveItem(id);
    audioService.playClink(); // metal clink delete sound
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end select-none">
          
          {/* Black Backdrop Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black backdrop-blur-sm cursor-pointer"
          />

          {/* Cart sliding drawer block */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md h-full bg-white text-black shadow-2xl flex flex-col z-10"
          >
            
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-black">
                <span className="text-red-600 font-extrabold text-sm uppercase tracking-wider">
                  Your Collection
                </span>
                <span className="text-xs text-gray-400 font-black">({totalItems} items)</span>
              </div>
              
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="py-24 text-center space-y-3">
                  <span className="text-3xl block">🥤</span>
                  <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest">
                    Your bag is empty
                  </h4>
                  <p className="text-xs text-gray-400 max-w-[200px] mx-auto leading-normal">
                    Fill it with refreshing moments, limited creations, or collectibles!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 border border-gray-100 rounded-2xl flex items-center gap-4 bg-gray-50/40 hover:bg-gray-50 transition-all"
                    >
                      {/* Product Thumbnail representation */}
                      <div className="w-12 h-16 flex-shrink-0 flex items-center justify-center bg-white rounded-xl shadow-sm">
                        <ProductImage type={item.product.image} className="w-8 h-12" />
                      </div>

                      {/* Detail metadata panel */}
                      <div className="flex-1 text-left min-w-0">
                        <h4 className="text-xs font-black text-black truncate leading-snug">
                          {item.product.name}
                        </h4>
                        
                        {/* Custom label badge (if personalized custom bottle is added!) */}
                        {item.customization && (
                          <div className="mt-1 flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 text-[8px] font-black text-red-600 uppercase bg-red-50 px-1.5 py-0.5 rounded-full">
                              <Sparkles size={8} />
                              <span>Custom Label: {item.customization.name}</span>
                            </span>
                            <span className="text-[7px] font-semibold text-gray-400 truncate">
                              Msg: "{item.customization.message}"
                            </span>
                          </div>
                        )}

                        <span className="text-[10px] font-bold text-gray-400 mt-1 block">
                          ${item.product.price.toFixed(2)} Each
                        </span>

                        {/* Quantity Adjustments */}
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="flex items-center bg-white border border-gray-100 rounded-full px-2 py-0.5 shadow-sm scale-90 -ml-1">
                            <button
                              onClick={() => handleDecrease(item)}
                              className="p-1 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="px-2 text-[10px] font-black text-black">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => handleIncrease(item)}
                              className="p-1 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-all cursor-pointer"
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          {/* Trash button */}
                          <button
                            onClick={() => handleRemove(item.id)}
                            className="p-1 text-gray-400 hover:text-red-600 rounded-full transition-all cursor-pointer"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Subtotal & Checkout Footer actions */}
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-4">
                <div className="space-y-1.5 font-semibold text-xs text-gray-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-black">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-bold">FREE DELIVERY</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200/50 pt-2 text-sm font-black text-black">
                    <span>Estimated Total</span>
                    <span className="text-red-600">${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={onCheckout}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/10 active:scale-[0.98]"
                >
                  <CreditCard size={14} />
                  <span>Secure Checkout</span>
                </button>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
