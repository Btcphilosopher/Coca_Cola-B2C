import React from 'react';
import { motion } from 'motion/react';
import { DISCOVER_ITEMS } from '../data';
import { ExternalLink, Compass, Music, Flame, Award, Globe } from 'lucide-react';

export const Discover: React.FC = () => {

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Innovation':
        return <Flame size={12} className="text-pink-300 animate-pulse" />;
      case 'Coke Studio':
        return <Music size={12} className="text-red-300" />;
      case 'Athletics':
        return <Award size={12} className="text-emerald-300" />;
      case 'Ecology':
        return <Globe size={12} className="text-emerald-400" />;
      default:
        return <Compass size={12} className="text-gray-300" />;
    }
  };

  return (
    <section id="discover" className="py-20 bg-gray-50 border-b border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <span className="text-[10px] font-black tracking-[0.3em] text-red-600 uppercase">
            EDITORIAL MAGAZINE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-1">
            Discover Coca-Cola
          </h2>
          <p className="text-xs text-gray-500 mt-2 max-w-md leading-relaxed font-semibold">
            Unpacking the lifestyle, innovations, sounds, and global culture surrounding the iconic contour script.
          </p>
        </div>

        {/* Asymmetrical Magazine Composition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {DISCOVER_ITEMS.map((item) => {
            // Determine width span based on item size parameter
            const gridSpan = 
              item.size === 'lg' 
                ? 'md:col-span-12 lg:col-span-8' 
                : item.size === 'md'
                ? 'md:col-span-6'
                : 'md:col-span-6 lg:col-span-4';

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -6, scale: 1.005 }}
                className={`group ${gridSpan} rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 relative min-h-[280px] sm:min-h-[340px] flex flex-col justify-end p-6 sm:p-8 ${item.color}`}
              >
                {/* Abstract vector backgrounds specific to categories */}
                <div className="absolute inset-0 z-0 opacity-15 overflow-hidden">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                    {item.category === 'Innovation' && (
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#FF00FF" strokeWidth="0.5" strokeDasharray="2 2" className="animate-spin" style={{ transformOrigin: 'center', animationDuration: '40s' }} />
                    )}
                    {item.category === 'Coke Studio' && (
                      <path d="M 10 90 L 90 10" stroke="#EF4444" strokeWidth="0.5" />
                    )}
                    {item.category === 'Ecology' && (
                      <ellipse cx="50" cy="50" rx="35" ry="15" fill="none" stroke="#10B981" strokeWidth="0.5" />
                    )}
                  </svg>
                </div>

                {/* Cover Dark Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent z-10" />

                {/* Content Details */}
                <div className="relative z-20 text-left">
                  
                  {/* Category Pill Tag */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[9px] font-black tracking-widest uppercase">
                    {getCategoryIcon(item.category)}
                    <span>{item.category}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-black mt-4 leading-tight group-hover:text-red-300 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-[11px] text-gray-300/80 mt-2 leading-relaxed font-semibold max-w-md">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-1.5 text-[10px] font-black tracking-widest uppercase text-white group-hover:underline transition-all">
                    <span>Read Article</span>
                    <ExternalLink size={12} />
                  </div>

                </div>

                {/* Glowing edge corner bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-pink-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
