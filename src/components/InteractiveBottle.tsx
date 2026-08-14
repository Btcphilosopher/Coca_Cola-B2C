import React, { useState, useEffect, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioService } from '../lib/audio';
import { Volume2, VolumeX, Hand, CheckCircle } from 'lucide-react';

interface InteractiveBottleProps {
  onOpened?: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export const InteractiveBottle: React.FC<InteractiveBottleProps> = ({ onOpened }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [capFlicked, setCapFlicked] = useState(false);
  const [shake, setShake] = useState(false);
  
  const holdTimer = useRef<number | null>(null);
  const animFrame = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressInterval = useRef<NodeJS.Timeout | null>(null);

  // Sync mute state with service
  useEffect(() => {
    setIsMuted(audioService.getMuteState());
  }, []);

  const handleMuteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = audioService.toggleMute();
    setIsMuted(nextMuted);
  };

  // Parallax mouse follow
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isHolding) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    
    // Smoothly set tilt rotation (max 15 degrees)
    setRotation({
      x: y * -15,
      y: x * 15
    });
  };

  const handleMouseLeave = () => {
    if (isHolding) return;
    setRotation({ x: 0, y: 0 });
  };

  // Click and hold cap logic
  const startOpening = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (isOpened) return;
    setIsHolding(true);
    setHoldProgress(0);
    audioService.playClick();

    // Sound builds up very slightly (synthesize minor clinks/ticks during tension)
    let tickCount = 0;
    progressInterval.current = setInterval(() => {
      setHoldProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval.current!);
          triggerOpenSuccess();
          return 100;
        }
        tickCount++;
        if (tickCount % 6 === 0) {
          audioService.playClink(); // Tiny metallic clicks as tension builds
        }
        return prev + 2.5; // takes ~4 seconds to open
      });
    }, 100);
  };

  const cancelOpening = () => {
    if (isOpened) return;
    setIsHolding(false);
    setHoldProgress(0);
    if (progressInterval.current) {
      clearInterval(progressInterval.current);
    }
  };

  const triggerOpenSuccess = () => {
    setIsOpened(true);
    setIsHolding(false);
    setCapFlicked(true);
    setShake(true);

    // Audio effects sequence
    audioService.playPop();
    setTimeout(() => {
      audioService.playFizz(2.0);
    }, 100);
    setTimeout(() => {
      audioService.playSuccess();
    }, 350);

    // Generate splashing droplets and sparkling bubbles
    generateSplashes();

    // Trigger parent callback
    if (onOpened) {
      setTimeout(onOpened, 1200);
    }

    // Stop shaking after 400ms
    setTimeout(() => setShake(false), 400);
  };

  // Spray particle burst simulation
  const generateSplashes = () => {
    const freshParticles: Particle[] = [];
    const colors = ['#FFFFFF', '#F40009', 'rgba(255, 220, 180, 0.8)', 'rgba(255,255,255,0.4)'];
    
    // 50 particles shooting up and outwards
    for (let i = 0; i < 60; i++) {
      const angle = (Math.random() * 120 + 30) * (Math.PI / 180); // 30deg to 150deg
      const speed = 4 + Math.random() * 8;
      freshParticles.push({
        id: i,
        x: 50, // center-cap position percent
        y: 15, // cap height percent
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.8,
        vy: -Math.sin(angle) * speed - 2, // shoot upwards
        size: 3 + Math.random() * 5,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    setParticles(freshParticles);
  };

  // Drive particle animation loop
  useEffect(() => {
    if (particles.length === 0) return;

    const updateParticles = () => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx * 0.4,
            y: p.y + p.vy * 0.4,
            vy: p.vy + 0.3, // gravity downward push
            alpha: p.alpha - 0.02,
            size: Math.max(0, p.size - 0.05)
          }))
          .filter((p) => p.alpha > 0 && p.size > 0)
      );
    };

    const interval = setInterval(updateParticles, 20);
    return () => clearInterval(interval);
  }, [particles]);

  const resetExperience = () => {
    setIsOpened(false);
    setCapFlicked(false);
    setHoldProgress(0);
    setParticles([]);
    audioService.playClick();
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-[480px] h-[550px] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-transparent to-red-950/20 rounded-3xl border border-white/5 backdrop-blur-md select-none transition-all duration-300 ${
        shake ? 'animate-bounce' : ''
      }`}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        transition: isHolding ? 'none' : 'transform 0.1s ease-out'
      }}
    >
      {/* Sound Controller in Top Corner */}
      <button
        onClick={handleMuteToggle}
        aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
        className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 border border-white/10 text-white transition-all cursor-pointer"
      >
        {isMuted ? <VolumeX size={18} className="text-red-400" /> : <Volume2 size={18} />}
      </button>

      {/* Background Interactive Particles (condensate floaters) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
        <div className="absolute top-[20%] left-[30%] w-2 h-2 bg-white/20 rounded-full animate-ping" />
        <div className="absolute top-[60%] right-[25%] w-3 h-3 bg-white/10 rounded-full animate-pulse" />
        <div className="absolute top-[40%] left-[15%] w-1.5 h-1.5 bg-white/30 rounded-full animate-bounce" />
      </div>

      {/* Core Bottle Wrapper */}
      <div className="relative w-full h-[400px] flex items-center justify-center">
        
        {/* Animated Flying Bottle Cap (on open event) */}
        <AnimatePresence>
          {capFlicked && (
            <motion.div
              initial={{ x: 0, y: -160, rotate: 0, opacity: 1 }}
              animate={{ 
                x: [0, 80, 160, 220], 
                y: [-160, -280, -180, 150], 
                rotate: 720,
                opacity: [1, 1, 0.8, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute z-30"
            >
              <svg viewBox="0 0 40 25" className="w-10 h-6 drop-shadow-lg">
                <path d="M 5 5 L 35 5 C 38 10, 38 13, 33 18 L 7 18 C 2 13, 2 10, 5 5 Z" fill="#F40009" stroke="#FFF" strokeWidth="1" />
                <path d="M 5 5 L 35 5 L 35 10 L 5 10 Z" fill="rgba(0,0,0,0.2)" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The Glass Contour Bottle Graphic with interactive elements */}
        <div className="relative w-[130px] h-[360px]">
          <svg viewBox="0 0 100 320" className="w-full h-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)]">
            <defs>
              <linearGradient id="glass-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                <stop offset="20%" stopColor="rgba(255,255,255,0.1)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.25)" />
                <stop offset="80%" stopColor="rgba(0,0,0,0.15)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
              </linearGradient>
              <linearGradient id="coke-liq" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E0A08" />
                <stop offset="50%" stopColor="#35140F" />
                <stop offset="100%" stopColor="#110504" />
              </linearGradient>
            </defs>

            {/* Coke Liquid Level - drops slightly if opened */}
            <path
              d={isOpened 
                ? "M 41 78 C 41 85, 34 95, 31 105 C 28 115, 31 125, 33 135 C 34 140, 27 155, 25 170 C 23 185, 27 200, 27 210 C 27 220, 24 235, 24 250 C 24 275, 30 295, 32 305 L 68 305 C 70 295, 76 275, 76 250 C 76 235, 73 220, 73 210 C 73 200, 77 185, 75 170 C 73 155, 66 140, 67 135 C 69 125, 72 110, 69 105 C 66 95, 59 85, 59 78 Z"
                : "M 41 48 C 41 55, 41 62, 41 62 C 41 75, 34 90, 31 100 C 28 110, 31 125, 33 135 C 34 140, 27 155, 25 170 C 23 185, 27 200, 27 210 C 27 220, 24 235, 24 250 C 24 275, 30 295, 32 305 L 68 305 C 70 295, 76 275, 76 250 C 76 235, 73 220, 73 210 C 73 200, 77 185, 75 170 C 73 155, 66 140, 67 135 C 69 125, 72 110, 69 100 C 66 90, 59 75, 59 62 C 59 62, 59 55, 59 48 Z"
              }
              fill="url(#coke-liq)"
              className="transition-all duration-1000"
            />

            {/* Bubbles float upwards continuously */}
            {Array.from({ length: 8 }).map((_, i) => (
              <circle
                key={i}
                cx={35 + (i * 4.2) % 30}
                cy={100 + (i * 22) % 180}
                r={1.2 + (i % 2) * 0.8}
                fill="rgba(244, 180, 0, 0.45)"
                opacity="0.8"
              />
            ))}

            {/* Glass contour mold */}
            <path
              d="M 40 40 
                 C 42 45, 41 55, 41 62
                 C 41 75, 34 90, 31 100
                 C 28 110, 31 125, 33 135
                 C 34 140, 27 155, 25 170
                 C 23 185, 27 200, 27 210
                 C 27 220, 24 235, 24 250
                 C 24 275, 30 295, 32 305
                 L 68 305
                 C 70 295, 76 275, 76 250
                 C 76 235, 73 220, 73 210
                 C 73 200, 77 185, 75 170
                 C 73 155, 66 140, 67 135
                 C 69 125, 72 110, 69 100
                 C 66 90, 59 75, 59 62
                 C 59 55, 58 45, 60 40 Z"
              fill="rgba(215, 245, 225, 0.35)"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1.5"
            />

            {/* Specular highlights for extreme gloss */}
            <path
              d="M 40 40 C 42 45, 41 55, 41 62 C 41 75, 34 90, 31 100 C 28 110, 31 125, 33 135 L 67 135 C 69 125, 72 110, 69 100 C 66 90, 59 75, 59 62 C 59 55, 58 45, 60 40 Z"
              fill="url(#glass-grad)"
              opacity="0.8"
            />

            {/* Brand Logo Label */}
            <path d="M 31.8 171 C 31.8 171, 28.5 180, 28 185 C 27.5 190, 27 197, 27 204 L 73 204 C 73 197, 72.5 190, 72 185 C 71.5 180, 68.2 171, 68.2 171 Z" fill="#F40009" />
            <g transform="translate(50, 187)">
              <text textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900" fontFamily="'Brush Script MT', 'Playfair Display', cursive, sans-serif">
                Coca-Cola
              </text>
              <text y="10" textAnchor="middle" fill="#FFFFFF" fontSize="3.5" fontWeight="800" fontFamily="system-ui, sans-serif" letterSpacing="0.8">
                ORIGINAL TASTE
              </text>
            </g>

            {/* Standard Bottle Cap (hidden if popped) */}
            {!isOpened && (
              <g id="bottle-cap-trigger" className="cursor-pointer group">
                <path
                  d="M 37 31 L 63 31 C 64 35, 64 37, 61 41 L 39 41 C 36 37, 36 35, 37 31 Z"
                  fill="#F40009"
                  stroke="#FFF"
                  strokeWidth="0.5"
                  className="transition-all duration-300"
                />
                {/* Cap metal ridges */}
                <line x1="41" y1="31" x2="41" y2="41" stroke="#AA0000" strokeWidth="0.8" />
                <line x1="45" y1="31" x2="45" y2="41" stroke="#AA0000" strokeWidth="0.8" />
                <line x1="50" y1="31" x2="50" y2="41" stroke="#AA0000" strokeWidth="0.8" />
                <line x1="55" y1="31" x2="55" y2="41" stroke="#AA0000" strokeWidth="0.8" />
                <line x1="59" y1="31" x2="59" y2="41" stroke="#AA0000" strokeWidth="0.8" />
              </g>
            )}
          </svg>

          {/* Interactive Click-and-Hold Target over the Cap */}
          {!isOpened && (
            <div
              onMouseDown={startOpening}
              onMouseUp={cancelOpening}
              onMouseLeave={cancelOpening}
              onTouchStart={startOpening}
              onTouchEnd={cancelOpening}
              className="absolute top-[8px] left-[50%] -translate-x-1/2 w-16 h-12 rounded-full flex items-center justify-center cursor-pointer bg-transparent hover:bg-white/10 border border-transparent hover:border-white/20 active:scale-95 transition-all z-10 group"
              title="Click and Hold to Open!"
            >
              <motion.div
                animate={{ scale: isHolding ? [1, 1.15, 1] : 1 }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="opacity-60 group-hover:opacity-100 transition-opacity"
              >
                <Hand className="w-5 h-5 text-white" />
              </motion.div>
            </div>
          )}

          {/* Liquid Decompression Bubbles/Mist Overlay (when opening) */}
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute pointer-events-none rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                opacity: p.alpha,
                transform: 'translate(-50%, -50%)',
                boxShadow: p.color === '#FFFFFF' ? '0 0 6px rgba(255,255,255,0.8)' : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Opening Prompt or Celebratory Message */}
      <div className="mt-4 text-center z-10">
        {!isOpened ? (
          <div>
            <div className="text-white font-bold tracking-wider text-base uppercase">
              {isHolding ? "Releasing Pressure..." : "Open a cold Coke"}
            </div>
            <p className="text-xs text-white/60 mt-1 max-w-[250px]">
              {isHolding 
                ? "Hold tight! Cap unscrewing..." 
                : "Click and HOLD the cap to pop open real magic!"}
            </p>

            {/* Circular Hold Progress Bar */}
            {isHolding && (
              <div className="mt-4 flex flex-col items-center justify-center">
                <div className="w-48 bg-white/10 h-1.5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    className="bg-red-500 h-full"
                    style={{ width: `${holdProgress}%` }}
                    transition={{ ease: "easeOut" }}
                  />
                </div>
                <span className="text-[10px] text-red-400 font-bold tracking-widest mt-1.5 uppercase">
                  {Math.round(holdProgress)}% Tightened
                </span>
              </div>
            )}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase tracking-wider text-lg">
              <CheckCircle size={18} />
              <span>That feeling.</span>
            </div>
            <p className="text-sm text-white/80 mt-1.5 max-w-[260px]">
              Pure, ice-cold, carbonated refreshment has been unleashed!
            </p>
            <div className="mt-4 flex gap-3">
              <button 
                onClick={resetExperience}
                className="px-4 py-1.5 rounded-full border border-white/25 hover:border-white text-[11px] font-bold text-white uppercase tracking-wider transition-all cursor-pointer"
              >
                Reset Bottle
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
