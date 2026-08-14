import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';

interface FeatureCardsProps {
  onTabChange: (tab: string) => void;
}

export const FeatureCards: React.FC<FeatureCardsProps> = ({ onTabChange }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-16 bg-white border-b border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* CARD 1: Share Together */}
          <div
            onMouseEnter={() => setHoveredCard(1)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onTabChange('discover')}
            className="group relative h-[360px] rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gray-100/50 flex flex-col justify-end p-6 md:p-8"
          >
            {/* Beautiful graphic representation of laughing friends using stylized CSS gradients & vectors */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent z-10" />
            
            {/* Dynamic CSS illustration representing friends laughing with coke bottles */}
            <div className="absolute inset-0 scale-100 group-hover:scale-105 transition-transform duration-700 ease-out">
              <div className="w-full h-full bg-[#FF8E53]/40 absolute" />
              {/* Abstract sunset celebration gradients */}
              <div className="w-[150%] h-[150%] rounded-full bg-gradient-to-tr from-pink-500 via-orange-400 to-yellow-200 absolute -bottom-1/4 -left-1/4 filter blur-2xl opacity-80" />
              
              {/* Floating bottles vector overlays */}
              <motion.div 
                animate={{ y: hoveredCard === 1 ? [0, -8, 0] : 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute right-8 bottom-12 z-0 opacity-60 w-16 h-40"
              >
                <svg viewBox="0 0 100 320" className="w-full h-full drop-shadow-lg">
                  <path d="M 40 40 Q 50 20 60 40 L 75 140 L 75 290 L 25 290 L 25 140 Z" fill="#2D0F0B" />
                  <path d="M 25 150 L 75 150" stroke="#F40009" strokeWidth="25" />
                  <ellipse cx="50" cy="30" rx="10" ry="4" fill="#F40009" />
                </svg>
              </motion.div>
              <motion.div 
                animate={{ y: hoveredCard === 1 ? [0, -12, 0] : 0 }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.2 }}
                className="absolute right-16 bottom-6 z-0 opacity-45 w-12 h-32 rotate-12"
              >
                <svg viewBox="0 0 100 320" className="w-full h-full drop-shadow-lg">
                  <path d="M 40 40 Q 50 20 60 40 L 75 140 L 75 290 L 25 290 L 25 140 Z" fill="#2D0F0B" />
                  <path d="M 25 150 L 75 150" stroke="#F40009" strokeWidth="25" />
                  <ellipse cx="50" cy="30" rx="10" ry="4" fill="#F40009" />
                </svg>
              </motion.div>
            </div>

            <div className="relative z-20 text-white text-left">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-orange-300">
                MOMENTS
              </span>
              <h3 className="text-xl md:text-2xl font-black mt-1 leading-tight text-white">
                Share Together
              </h3>
              <p className="text-xs text-gray-200/80 mt-2 font-medium max-w-[240px]">
                Celebrate friendships and make every moment refreshing.
              </p>
              
              <div className="mt-5 flex items-center gap-1.5 text-xs font-black tracking-wider uppercase text-white group-hover:text-red-300 transition-colors">
                <span>Discover</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* CARD 2: Coca-Cola Creations */}
          <div
            onMouseEnter={() => setHoveredCard(2)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onTabChange('creations')}
            className="group relative h-[360px] rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gray-150 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-b from-red-600 to-red-800"
          >
            {/* Dynamic floaters representing limited editions (Dreamworld, Starlight, Y3000) */}
            <div className="absolute inset-0 bg-red-600 opacity-90 group-hover:opacity-100 transition-opacity" />
            
            {/* Cosmic Creations Floating Cans (SVG illustrations) */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{ 
                  y: hoveredCard === 2 ? [-15, -25, -15] : -15,
                  rotate: hoveredCard === 2 ? [10, 15, 10] : 10 
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-4 top-10 w-20 h-40 opacity-95"
              >
                {/* Sleek Creations Can Representation */}
                <svg viewBox="0 0 100 220" className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
                  <path d="M 12 16 Q 50 21 88 16 L 88 210 Q 50 215 12 210 Z" fill="url(#dreamworld-grad-cards)" />
                  <path d="M 12 16 Q 50 21 88 16 L 88 210 Q 50 215 12 210 Z" fill="rgba(255,255,255,0.15)" />
                  <g transform="translate(50, 110) rotate(-90)">
                    <text textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="'Brush Script MT', cursive">
                      Coca-Cola
                    </text>
                  </g>
                  <ellipse cx="50" cy="12" rx="38" ry="4" fill="#E2E8F0" />
                  <defs>
                    <linearGradient id="dreamworld-grad-cards" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D2FF" />
                      <stop offset="50%" stopColor="#8A2BE2" />
                      <stop offset="100%" stopColor="#FFA500" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              <motion.div
                animate={{ 
                  y: hoveredCard === 2 ? [35, 25, 35] : 35,
                  rotate: hoveredCard === 2 ? [-12, -8, -12] : -12 
                }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="absolute right-20 top-20 w-16 h-32 opacity-75"
              >
                <svg viewBox="0 0 100 220" className="w-full h-full drop-shadow-lg">
                  <path d="M 12 16 Q 50 21 88 16 L 88 210 Q 50 215 12 210 Z" fill="url(#starlight-grad-cards)" />
                  <g transform="translate(50, 110) rotate(-90)">
                    <text textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900" fontFamily="'Brush Script MT', cursive">
                      Coca-Cola
                    </text>
                  </g>
                  <ellipse cx="50" cy="12" rx="38" ry="4" fill="#D1D5DB" />
                  <defs>
                    <linearGradient id="starlight-grad-cards" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4B0082" />
                      <stop offset="100%" stopColor="#FF69B4" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </div>

            <div className="relative z-20 text-white text-left">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-pink-300 flex items-center gap-1">
                <Sparkles size={11} />
                <span>CO-CREATED</span>
              </span>
              <h3 className="text-xl md:text-2xl font-black mt-1 leading-tight text-white">
                Coca-Cola® Creations
              </h3>
              <p className="text-xs text-red-100/80 mt-2 font-medium max-w-[200px]">
                Explore limited editions that blend imagination and flavor.
              </p>
              
              <div className="mt-5 flex items-center gap-1.5 text-xs font-black tracking-wider uppercase text-white group-hover:text-pink-300 transition-colors">
                <span>Explore</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* CARD 3: Our Commitment */}
          <div
            onMouseEnter={() => setHoveredCard(3)}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onTabChange('sustainability')}
            className="group relative h-[360px] rounded-3xl overflow-hidden shadow-md cursor-pointer border border-gray-100/50 flex flex-col justify-end p-6 md:p-8"
          >
            {/* Winding Emerald River Valley representational graphics */}
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/95 via-emerald-900/40 to-transparent z-10" />
            
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-[#0c1f17] z-0" />
            
            {/* Continuous Environmental Parallax layers */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              {/* Rivers & hills SVG */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full opacity-60">
                {/* Hills */}
                <path d="M 0 60 C 30 50, 70 80, 100 60 L 100 100 L 0 100 Z" fill="#0E3D26" />
                <path d="M 0 75 C 40 65, 60 90, 100 80 L 100 100 L 0 100 Z" fill="#0A2C1C" />
                
                {/* Winding River (moves subtly on card hover!) */}
                <motion.path
                  d="M 50 100 C 45 80, 55 70, 50 60 C 48 55, 42 50, 44 40 L 48 40 C 46 50, 52 55, 54 60 C 59 70, 49 80, 54 100 Z"
                  fill="#50B4FF"
                  animate={{ 
                    d: hoveredCard === 3 
                      ? "M 52 100 C 47 82, 57 72, 52 61 C 50 56, 44 51, 46 41 L 50 41 C 48 51, 54 56, 56 61 C 61 72, 51 82, 56 100 Z" 
                      : "M 50 100 C 45 80, 55 70, 50 60 C 48 55, 42 50, 44 40 L 48 40 C 46 50, 52 55, 54 60 C 59 70, 49 80, 54 100 Z"
                  }}
                  transition={{ duration: 2.0, ease: "easeInOut" }}
                />

                {/* Sky clouds (drifting) */}
                <motion.g 
                  animate={{ x: hoveredCard === 3 ? [0, 15, 0] : [0, 5, 0] }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  opacity="0.3"
                  fill="#FFF"
                >
                  <ellipse cx="20" cy="20" rx="12" ry="4" />
                  <ellipse cx="75" cy="25" rx="16" ry="5" />
                </motion.g>
              </svg>
            </div>

            <div className="relative z-20 text-white text-left">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase text-emerald-300 flex items-center gap-1">
                <Compass size={11} />
                <span>PLANET</span>
              </span>
              <h3 className="text-xl md:text-2xl font-black mt-1 leading-tight text-white">
                Our Commitment
              </h3>
              <p className="text-xs text-emerald-100/80 mt-2 font-medium max-w-[220px]">
                Working for a better world and a more sustainable future.
              </p>
              
              <div className="mt-5 flex items-center gap-1.5 text-xs font-black tracking-wider uppercase text-emerald-300 group-hover:text-emerald-100 transition-colors">
                <span>Discover</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
