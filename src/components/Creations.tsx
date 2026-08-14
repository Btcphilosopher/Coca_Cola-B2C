import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CREATIONS_PRODUCTS } from '../data';
import { ProductImage } from './ProductImage';
import { Sparkles, ShoppingBag, X, Zap, Rotate3d, Play } from 'lucide-react';
import { audioService } from '../lib/audio';

interface CreationsProps {
  onAddToBag: (product: any) => void;
}

export const Creations: React.FC<CreationsProps> = ({ onAddToBag }) => {
  const [activeCreation, setActiveCreation] = useState<any | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleLaunchExperience = (product: any) => {
    setActiveCreation(product);
    audioService.playPop(); // Cinematic play pop when entering
    setTimeout(() => {
      audioService.playFizz(3.0); // Decompression fizz inside nebula
    }, 150);
  };

  const handleQuickAdd = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    onAddToBag(product);
  };

  return (
    <section id="creations" className="py-20 bg-[#070114] text-white overflow-hidden relative select-none">
      
      {/* Starry Constellation Backdrop Vector */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <circle cx="20" cy="30" r="0.1" fill="#FFF" />
          <circle cx="80" cy="20" r="0.15" fill="#FFF" />
          <circle cx="45" cy="75" r="0.2" fill="#FFF" />
          <circle cx="90" cy="85" r="0.1" fill="#FFF" />
          {/* Nebula dust */}
          <radialGradient id="nebula" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(138,43,226,0.3)" />
            <stop offset="50%" stopColor="rgba(255,105,180,0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <rect width="100" height="100" fill="url(#nebula)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Futuristic Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-black tracking-widest uppercase mb-4"
          >
            <Zap size={11} className="text-yellow-400" />
            <span>COCA-COLA® CREATIONS</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-none">
            The Frontiers of Imagination
          </h2>
          <p className="text-xs text-indigo-200/60 mt-4 leading-relaxed font-medium">
            Step into limited-edition launches that fuse digital tech, gaming algorithms, and fantasy sensations. Real magic co-created.
          </p>
        </div>

        {/* 3 Column Cans list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CREATIONS_PRODUCTS.map((product) => {
            const isHovered = hoveredId === product.id;

            return (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleLaunchExperience(product)}
                className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col items-center justify-between min-h-[460px] cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all shadow-2xl"
              >
                
                {/* Float tags */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                  <span className="bg-red-600 text-[8px] font-black tracking-widest text-white px-2.5 py-1 rounded-full uppercase">
                    LIMITED EDITION
                  </span>
                  {product.id === 'creations-y3000' && (
                    <span className="bg-purple-600 text-[8px] font-black tracking-widest text-white px-2.5 py-1 rounded-full uppercase">
                      AI GENERATED
                    </span>
                  )}
                </div>

                {/* Rotating floating can graphic */}
                <div className="relative w-full aspect-[1/2] max-h-[220px] flex items-center justify-center mt-6">
                  <ProductImage
                    type={product.image}
                    isHovered={isHovered}
                    enableFloat={true}
                    className="w-full h-full"
                  />
                </div>

                {/* Product information block */}
                <div className="w-full text-center mt-6 space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-indigo-400 uppercase">
                    {product.tagline}
                  </span>
                  <h3 className="text-xl font-black tracking-tight leading-tight group-hover:text-pink-300 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="pt-4 flex items-center justify-center gap-3">
                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className="px-4 py-2 rounded-full bg-white text-black hover:bg-red-600 hover:text-white font-extrabold text-[10px] tracking-wider uppercase transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <ShoppingBag size={11} />
                      <span>Shop Now</span>
                    </button>
                    
                    <span className="text-xs text-gray-400 font-bold">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Sparkling accent particles on hovered can card */}
                {isHovered && (
                  <div className="absolute inset-0 pointer-events-none rounded-3xl border border-indigo-500/30">
                    <div className="absolute top-1/4 right-8 w-1 h-1 bg-white rounded-full animate-ping" />
                    <div className="absolute bottom-1/4 left-8 w-1 h-1 bg-white rounded-full animate-ping" />
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>

      {/* Cinematic Full Screen Portal Galaxy Experience */}
      <AnimatePresence>
        {activeCreation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#03000b] flex flex-col items-center justify-center p-4"
          >
            {/* Hyperspace dynamic star field simulation backdrop */}
            <div className="absolute inset-0 z-0 overflow-hidden opacity-30 pointer-events-none">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full scale-150 animate-pulse">
                <defs>
                  <radialGradient id="portal-neb" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={activeCreation.color} />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
                <rect width="100" height="100" fill="url(#portal-neb)" />
              </svg>
            </div>

            {/* Escape Close Button */}
            <button
              onClick={() => setActiveCreation(null)}
              className="absolute top-6 right-6 p-3 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 border border-white/10 rounded-full transition-all cursor-pointer z-20 flex items-center gap-1.5 text-xs font-bold"
            >
              <X size={16} />
              <span>EXIT PORTAL</span>
            </button>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10 p-4 select-none">
              
              {/* Spinning 3D rotated big can view */}
              <div className="md:col-span-6 flex justify-center">
                <motion.div
                  animate={{ 
                    rotate: 360,
                    y: [0, -12, 0]
                  }}
                  transition={{ 
                    rotate: { duration: 18, repeat: Infinity, ease: "linear" },
                    y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="w-48 sm:w-60 aspect-[1/2] flex items-center justify-center"
                >
                  <ProductImage type={activeCreation.image} isHovered={true} className="w-full h-full" />
                </motion.div>
              </div>

              {/* Informational tech panel */}
              <div className="md:col-span-6 text-left space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[9px] font-black tracking-widest uppercase mb-3 text-pink-300">
                    <Rotate3d size={11} className="animate-spin" style={{ animationDuration: '6s' }} />
                    <span>NEBULA STAGE ACTIVE</span>
                  </div>
                  
                  <h3 className="text-3xl sm:text-5xl font-black tracking-tight leading-none text-white">
                    {activeCreation.name}
                  </h3>
                  <p className="text-sm font-bold text-indigo-300 mt-2">
                    {activeCreation.tagline}
                  </p>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed font-semibold">
                  {activeCreation.description}
                </p>

                {/* Embedded tech logs representation */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 font-mono text-[10px] text-gray-300/80 space-y-2">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-gray-400">STATUS:</span>
                    <span className="text-green-400 font-bold">CIRCULATING</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-gray-400">CO-CREATED BY:</span>
                    <span>AI + SENSORY LAB ALPHA</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-gray-400">COMPOSITION:</span>
                    <span>SWEET FLUID ESTERS + GAS CARBO</span>
                  </div>
                </div>

                {/* CTA actions inside the portal */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      onAddToBag(activeCreation);
                      setActiveCreation(null);
                    }}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-red-500/20"
                  >
                    <ShoppingBag size={14} />
                    <span>Purchase Limited Edition</span>
                  </button>

                  <span className="text-lg font-bold text-white/60">
                    ${activeCreation.price.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
