import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Globe, RotateCw, Sparkles, Droplets } from 'lucide-react';

export const Sustainability: React.FC = () => {
  return (
    <section id="sustainability" className="py-20 bg-emerald-950 text-white overflow-hidden relative select-none">
      
      {/* Background vector fluid flowing patterns (represents clean water & circularity) */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full scale-105">
          {/* Circular loops */}
          <circle cx="20" cy="80" r="30" fill="none" stroke="#FFF" strokeWidth="0.5" strokeDasharray="3 3" />
          <path d="M 0 50 C 30 20, 60 80, 100 50 C 130 20, 160 80, 200 50" fill="none" stroke="#FFF" strokeWidth="1.5" />
          <path d="M 0 60 C 20 40, 50 70, 80 50 C 110 30, 140 70, 180 50" fill="none" stroke="#FFF" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        
        {/* Two-Column Top Presentation Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-black tracking-widest uppercase mb-4">
              <Leaf size={11} className="text-emerald-300" />
              <span>OUR COMMITMENT</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-none text-white">
              A World Without Waste
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm text-emerald-100/70 leading-relaxed font-medium">
              We are working for a better world and a more sustainable future. By pioneering carbon neutrality, 100% recyclable packages, and complete regional water replenishment, we aim to ensure real magic is enjoyed responsibly.
            </p>
          </div>
        </div>

        {/* Big Three Statistical Counters matching prompt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Statistic 1: 100% Recyclable Packaging */}
          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 sm:p-8 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <div className="absolute top-4 right-4 text-emerald-400">
              <RotateCw className="animate-spin" style={{ animationDuration: '8s' }} size={16} />
            </div>

            <span className="text-[10px] font-bold text-emerald-400 tracking-widest uppercase">
              CIRCULAR METRIC
            </span>

            <div className="text-5xl sm:text-6xl font-black tracking-tight text-white mt-4 flex items-baseline gap-1">
              <span>100%</span>
              <span className="text-xs font-bold text-emerald-400">TARGET REACHED</span>
            </div>

            <h3 className="text-base font-black text-white mt-4">
              Recyclable Packaging Material
            </h3>
            
            <p className="text-xs text-emerald-100/60 mt-2 leading-relaxed font-semibold">
              Designing fully closed circular pathways for all bottles and cans to transition entirely into high-fidelity secondary food-grade packaging.
            </p>

            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full w-max">
              <span>2030 GLOBAL GOAL REACHED</span>
            </div>
          </motion.div>

          {/* Statistic 2: Water Replenishment */}
          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 sm:p-8 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <div className="absolute top-4 right-4 text-sky-400">
              <Droplets className="animate-bounce" size={16} />
            </div>

            <span className="text-[10px] font-bold text-sky-300 tracking-widest uppercase">
              REPLENISHMENT METRIC
            </span>

            <div className="text-5xl sm:text-6xl font-black tracking-tight text-white mt-4 flex items-baseline gap-1">
              <span>92%</span>
              <span className="text-xs font-bold text-sky-300">CURRENT TARGET</span>
            </div>

            <h3 className="text-base font-black text-white mt-4">
              Clean Watershed Return Volume
            </h3>
            
            <p className="text-xs text-emerald-100/60 mt-2 leading-relaxed font-semibold">
              Returning every single drop of water used during processing directly back to localized spring watersheds and native marsh eco-systems.
            </p>

            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-sky-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full w-max">
              <span>ON-GOING EFFORTS</span>
            </div>
          </motion.div>

          {/* Statistic 3: Infinite Possibilities */}
          <motion.div
            whileHover={{ y: -6 }}
            className="p-6 sm:p-8 bg-white/5 border border-white/10 rounded-3xl relative overflow-hidden group hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <div className="absolute top-4 right-4 text-emerald-300">
              <Globe size={16} />
            </div>

            <span className="text-[10px] font-bold text-emerald-300 tracking-widest uppercase">
              ECOLOGICAL HORIZONS
            </span>

            <div className="text-5xl sm:text-6xl font-black tracking-tight text-white mt-4 flex items-baseline gap-1">
              <span className="text-6xl font-serif">∞</span>
              <span className="text-xs font-bold text-emerald-300">POSSIBILITIES</span>
            </div>

            <h3 className="text-base font-black text-white mt-4">
              Possibilities for a Better Future
            </h3>
            
            <p className="text-xs text-emerald-100/60 mt-2 leading-relaxed font-semibold">
              Investing aggressively in solar microgrid generation for bottling plants and transitioning our logistics fleet to clean bio-fuels.
            </p>

            <div className="mt-6 flex items-center gap-2 text-[10px] font-black text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full w-max">
              <span>CONTINUOUS EVOLUTION</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
