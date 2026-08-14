import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, Pause, Sparkles, Droplets } from 'lucide-react';
import { InteractiveBottle } from './InteractiveBottle';
import { ProductImage } from './ProductImage';

interface HeroProps {
  onExploreProducts: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProducts }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInteractiveModalOpen, setIsInteractiveModalOpen] = useState(false);

  const slides = [
    {
      id: 0,
      eyebrow: 'REAL MAGIC™',
      title: 'Refresh the feeling',
      description: 'Coca-Cola brings you moments of real magic, every day. Share an ice-cold feeling today and light up your senses!',
      bottleType: 'classic',
      ctaText: 'Explore Products',
      accentColor: '#F40009'
    },
    {
      id: 1,
      eyebrow: 'COCA-COLA® CREATIONS',
      title: 'Taste the Future Today',
      description: 'Co-created with AI, the limited edition Y3000 Zero Sugar brings a refreshing, optimistic flavor from the next millennium.',
      bottleType: 'y3000',
      ctaText: 'Discover Creations',
      accentColor: '#8A2BE2'
    },
    {
      id: 2,
      eyebrow: 'ZERO COMPROMISE',
      title: 'Real Taste. Zero Sugar.',
      description: 'Experience the ultimate legendary flavor with zero sugar and zero calories. Pure crisp soda magic in every drop.',
      bottleType: 'zero',
      ctaText: 'Shop Zero Sugar',
      accentColor: '#111111'
    }
  ];

  // Auto-play slides
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Drifting ice cubes particles
  const iceCubes = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      x: 40 + Math.random() * 50,
      y: 10 + Math.random() * 80,
      size: 15 + Math.random() * 30,
      rotation: Math.random() * 360,
      duration: 12 + Math.random() * 15,
      delay: i * -2
    }));
  }, []);

  return (
    <section 
      id="hero" 
      className="relative pt-16 min-h-[90vh] md:min-h-screen bg-gradient-to-br from-[#800004] via-[#F40009] to-[#3a0002] overflow-hidden flex items-center"
    >
      {/* Cinematic Environmental Background Assets (drifting mist, condensation overlays) */}
      <div className="absolute inset-0 opacity-40 pointer-events-none mix-blend-color-dodge">
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-[#FF4F56]/30 rounded-full filter blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-black/40 rounded-full filter blur-[100px]" />
      </div>

      {/* Condensation droplet particles on the whole page viewport backdrop */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/70"
            style={{
              left: `${10 + (i * 17) % 80}%`,
              top: `${15 + (i * 23) % 70}%`,
              width: `${1.5 + (i % 3)}px`,
              height: `${1.5 + (i % 3)}px`,
            }}
          />
        ))}
      </div>

      {/* 3D Drifting Ice Particles (framer-motion physics) */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {iceCubes.map((cube) => (
          <motion.div
            key={cube.id}
            initial={{ y: -100, x: `${cube.x}%`, rotate: cube.rotation, opacity: 0 }}
            animate={{ 
              y: '110vh', 
              rotate: cube.rotation + 180,
              opacity: [0, 0.4, 0.4, 0]
            }}
            transition={{
              duration: cube.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: cube.delay
            }}
            className="absolute flex items-center justify-center bg-white/5 border border-white/20 rounded-lg backdrop-blur-md shadow-inner"
            style={{
              width: `${cube.size}px`,
              height: `${cube.size}px`,
            }}
          >
            {/* Water drop inside ice */}
            <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
          </motion.div>
        ))}
      </div>

      {/* Hero Core Slide Contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Slide Text Panel (Staggered Intro Animations) */}
          <div className="lg:col-span-6 text-white text-left select-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.15 }
                  },
                  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
                }}
              >
                {/* Eyebrow Label */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="flex items-center gap-1.5 text-xs font-black tracking-[0.25em] uppercase text-red-100 opacity-90"
                >
                  <Sparkles size={12} className="text-yellow-300 animate-spin" />
                  <span>{slides[currentSlide].eyebrow}</span>
                </motion.div>

                {/* Heading */}
                <motion.h1
                  variants={{
                    hidden: { opacity: 0, y: 25 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none mt-4 text-white"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  {slides[currentSlide].title}
                </motion.h1>

                {/* Editorial Subdescription */}
                <motion.p
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="text-sm sm:text-base text-red-100/80 mt-6 max-w-lg leading-relaxed font-medium"
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* Staggered CTAs */}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  className="mt-10 flex flex-wrap gap-4"
                >
                  <button
                    onClick={onExploreProducts}
                    className="px-8 py-4 bg-white text-red-600 font-extrabold text-xs uppercase tracking-widest rounded-full hover:bg-red-50 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>{slides[currentSlide].ctaText}</span>
                    <span className="text-sm font-black">→</span>
                  </button>

                  <button
                    onClick={() => setIsInteractiveModalOpen(true)}
                    className="px-6 py-4 bg-transparent border-2 border-white/30 text-white font-extrabold text-xs uppercase tracking-widest rounded-full hover:border-white hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Droplets size={14} className="animate-bounce" />
                    <span>Experience the Bottle</span>
                  </button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Immersive Product Presentation with splash layers */}
          <div className="lg:col-span-6 flex justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.8, rotate: -15, y: 60 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 15, y: -60 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15, delay: 0.2 }}
                className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-[1/2.2] flex items-center justify-center"
              >
                {/* Liquid splash SVG Crown container backdrop */}
                <div className="absolute inset-0 flex items-center justify-center scale-150 pointer-events-none opacity-45 mix-blend-screen z-0 select-none">
                  <svg viewBox="0 0 200 200" className="w-full h-full animate-pulse">
                    <path
                      d="M 100 10 
                         C 120 40, 140 10, 150 45
                         C 160 80, 190 70, 180 100
                         C 170 130, 185 160, 150 165
                         C 115 170, 100 190, 80 170
                         C 60 150, 20 160, 25 120
                         C 30 80, 10 70, 35 45
                         C 60 20, 80 40, 100 10 Z"
                      fill="rgba(255,255,255,0.2)"
                    />
                    <path
                      d="M 100 30 C 115 50, 130 30, 140 55 C 150 80, 170 75, 160 95 C 150 115, 160 140, 135 145 C 110 150, 100 165, 85 150 C 70 135, 35 140, 40 110 C 45 80, 25 75, 45 55 C 65 35, 85 50, 100 30 Z"
                      fill="rgba(255,220,200,0.15)"
                    />
                  </svg>
                </div>

                {/* Custom-built vector rendering for bottle or Creations can */}
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <div className="w-[180px] sm:w-[220px] aspect-[1/2.8] flex items-center justify-center">
                    <ProductImage
                      type={slides[currentSlide].bottleType}
                      isHovered={true}
                      enableFloat={true}
                      className="w-full h-full scale-125 drop-shadow-[0_25px_50px_rgba(0,0,0,0.8)]"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Carousel Navigation, Indicators, Play/Pause Toggles */}
        <div className="mt-12 flex items-center justify-between border-t border-white/15 pt-6 select-none">
          
          {/* Left Arrow */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-white hover:bg-white/10 active:scale-90 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-white hover:bg-white/10 active:scale-90 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots Indicators & Autoplay controls */}
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <span className="h-4 w-px bg-white/25" />

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 text-white hover:text-red-200 active:scale-90 transition-all cursor-pointer"
              aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
          </div>

        </div>
      </div>

      {/* Experience The Bottle Interactive Modal Drawer Overlay */}
      <AnimatePresence>
        {isInteractiveModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 30 }}
              className="relative w-full max-w-lg bg-[#0F0203] rounded-3xl p-6 md:p-8 shadow-2xl border border-white/10 text-white text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsInteractiveModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-all cursor-pointer"
              >
                <Pause size={12} className="hidden" /> {/* standard icon */}
                <span className="font-extrabold text-sm uppercase px-1">Close ×</span>
              </button>

              <div className="mb-4">
                <span className="text-[10px] font-black tracking-[0.3em] uppercase text-red-500">
                  REAL MAGIC SENSORY STUDY
                </span>
                <h3 className="text-2xl font-black tracking-tight mt-1">
                  Coca-Cola Decompression Valve
                </h3>
              </div>

              {/* Mounted physical interactive engine! */}
              <InteractiveBottle onOpened={() => {}} />

              <p className="text-[10px] text-white/40 mt-3 italic">
                Adjust speaker volume. Pure synthesized carbonation.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
