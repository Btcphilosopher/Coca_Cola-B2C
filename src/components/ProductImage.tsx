import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface ProductImageProps {
  type: string;
  className?: string;
  isHovered?: boolean;
  customLabelText?: string;
  customAccentColor?: string;
  interactiveRotation?: number; // degree
  enableFloat?: boolean;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  type,
  className = '',
  isHovered = false,
  customLabelText = '',
  customAccentColor = '',
  interactiveRotation = 0,
  enableFloat = false
}) => {
  // Bubbles rising animation keys
  const bubbles = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      cx: 32 + Math.random() * 36, // center-ish in the liquid
      cy: 110 + Math.random() * 100,
      r: 1 + Math.random() * 2.2,
      duration: 1.2 + Math.random() * 1.5,
      delay: Math.random() * 2
    }));
  }, [type]);

  // Droplets for condensation
  const droplets = useMemo(() => {
    return Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      cx: 30 + Math.random() * 40,
      cy: 60 + Math.random() * 140,
      r: 1.2 + Math.random() * 1.8
    }));
  }, [type]);

  // Determine styling based on type
  const styleConfig = useMemo(() => {
    const defaultColor = '#F40009'; // Brand red
    switch (type) {
      case 'classic':
        return {
          liquidColor: '#2D0F0B', // Rich dark brown
          labelColor: '#F40009',
          labelText: 'Coca-Cola',
          labelSubText: 'ORIGINAL TASTE',
          glassTint: 'rgba(190, 225, 200, 0.45)', // Georgia green tint
          capColor: '#F40009',
          glowColor: 'rgba(244, 0, 9, 0.35)',
          isCan: false
        };
      case 'zero':
        return {
          liquidColor: '#1A0A08', // Deep near-black
          labelColor: '#000000',
          labelText: 'Coca-Cola',
          labelSubText: 'ZERO SUGAR',
          glassTint: 'rgba(180, 180, 180, 0.35)',
          capColor: '#000000',
          glowColor: 'rgba(255, 0, 0, 0.25)',
          isCan: false
        };
      case 'vanilla':
        return {
          liquidColor: '#341812',
          labelColor: '#FDF5E6', // Cream gold
          labelText: 'Coca-Cola',
          labelSubText: 'VANILLA',
          glassTint: 'rgba(235, 220, 195, 0.4)',
          capColor: '#D2B48C',
          glowColor: 'rgba(210, 180, 140, 0.35)',
          isCan: false
        };
      case 'diet':
        return {
          liquidColor: '#2F120D',
          labelColor: '#D1D5DB', // Silver
          labelText: 'diet Coke',
          labelSubText: 'ZERO CALORIES',
          glassTint: 'rgba(220, 225, 230, 0.45)',
          capColor: '#D1D5DB',
          glowColor: 'rgba(209, 213, 219, 0.35)',
          isCan: false
        };
      case 'cherry':
        return {
          liquidColor: '#28070F', // Burgundy brown
          labelColor: '#5C061E',
          labelText: 'Coca-Cola',
          labelSubText: 'CHERRY FLAVOUR',
          glassTint: 'rgba(210, 180, 190, 0.45)',
          capColor: '#5C061E',
          glowColor: 'rgba(150, 0, 50, 0.35)',
          isCan: false
        };
      case 'zero-cherry':
        return {
          liquidColor: '#1E050B',
          labelColor: '#000000',
          labelText: 'Coca-Cola',
          labelSubText: 'ZERO CHERRY',
          glassTint: 'rgba(190, 170, 180, 0.35)',
          capColor: '#2D0A1C',
          glowColor: 'rgba(100, 0, 40, 0.35)',
          isCan: false
        };
      case 'sprite':
        return {
          liquidColor: 'transparent', // Clear liquid
          labelColor: '#008B45', // Green
          labelText: 'Sprite',
          labelSubText: 'LEMON-LIME',
          glassTint: 'rgba(170, 240, 190, 0.65)', // Bright green bottle
          capColor: '#FFD700', // Yellow cap
          glowColor: 'rgba(0, 200, 80, 0.35)',
          isCan: false
        };
      case 'fanta':
        return {
          liquidColor: '#FF8C00', // Bright orange juice
          labelColor: '#0047AB', // Fanta blue
          labelText: 'Fanta',
          labelSubText: 'ORANGE',
          glassTint: 'rgba(255, 255, 255, 0.25)', // Clear textured bottle
          capColor: '#FF4500',
          glowColor: 'rgba(255, 140, 0, 0.4)',
          isCan: false
        };
      case 'y3000':
        return {
          isCan: true,
          primaryColor: '#8A2BE2',
          accentColor: '#FF00FF',
          labelText: 'Coca-Cola®',
          labelSubText: 'Y3000 ZERO SUGAR',
          gradientId: 'y3000-grad',
          glowColor: 'rgba(138, 43, 226, 0.5)'
        };
      case 'starlight':
        return {
          isCan: true,
          primaryColor: '#4B0082',
          accentColor: '#FF69B4',
          labelText: 'Coca-Cola®',
          labelSubText: 'STARLIGHT',
          gradientId: 'starlight-grad',
          glowColor: 'rgba(255, 105, 180, 0.5)'
        };
      case 'dreamworld':
        return {
          isCan: true,
          primaryColor: '#00D2FF',
          accentColor: '#FFA500',
          labelText: 'Coca-Cola®',
          labelSubText: 'DREAMWORLD',
          gradientId: 'dreamworld-grad',
          glowColor: 'rgba(0, 210, 255, 0.5)'
        };
      case 'personalize':
        return {
          liquidColor: '#2D0F0B',
          labelColor: customAccentColor || '#F40009',
          labelText: customLabelText || 'YOUR NAME',
          labelSubText: 'REAL MAGIC',
          glassTint: 'rgba(190, 225, 200, 0.45)',
          capColor: customAccentColor || '#F40009',
          glowColor: 'rgba(244, 0, 9, 0.4)',
          isCan: false
        };
      default:
        return {
          liquidColor: '#2D0F0B',
          labelColor: defaultColor,
          labelText: 'Coca-Cola',
          labelSubText: 'ORIGINAL TASTE',
          glassTint: 'rgba(190, 225, 200, 0.45)',
          capColor: '#F40009',
          glowColor: 'rgba(244, 0, 9, 0.35)',
          isCan: false
        };
    }
  }, [type, customLabelText, customAccentColor]);

  // Apply continuous floating or hovered animation
  const springRotation = interactiveRotation !== 0 ? interactiveRotation : (isHovered ? 6 : 0);

  if (styleConfig.isCan) {
    // Return High-fidelity sleek CAN representation
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        {/* Soft background aura glow */}
        <motion.div
          animate={{
            scale: isHovered ? 1.25 : 0.9,
            opacity: isHovered ? 0.7 : 0.2
          }}
          transition={{ duration: 0.4 }}
          className="absolute w-3/4 h-3/4 rounded-full filter blur-xl -z-10 pointer-events-none"
          style={{ backgroundColor: styleConfig.glowColor }}
        />

        <motion.div
          animate={enableFloat ? {
            rotate: [springRotation - 1, springRotation + 2, springRotation - 1],
            y: isHovered ? -14 : [0, -8, 0],
            scale: isHovered ? 1.08 : 1
          } : {
            rotate: springRotation,
            y: isHovered ? -14 : 0,
            scale: isHovered ? 1.08 : 1
          }}
          transition={enableFloat ? {
            y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            scale: { type: 'spring', stiffness: 220, damping: 15 }
          } : { type: 'spring', stiffness: 220, damping: 15 }}
          className="relative w-full h-full max-w-[150px] aspect-[1/2.2]"
        >
          <svg viewBox="0 0 100 220" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id={styleConfig.gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={styleConfig.primaryColor} />
                <stop offset="50%" stopColor="#2A085C" />
                <stop offset="100%" stopColor={styleConfig.accentColor || '#000000'} />
              </linearGradient>
              <linearGradient id="metal-lid" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A0A0A0" />
                <stop offset="25%" stopColor="#E8E8E8" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="75%" stopColor="#D8D8D8" />
                <stop offset="100%" stopColor="#787878" />
              </linearGradient>
              <linearGradient id="can-shade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(0,0,0,0.4)" />
                <stop offset="15%" stopColor="rgba(0,0,0,0.15)" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.25)" />
                <stop offset="85%" stopColor="rgba(0,0,0,0.1)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0.65)" />
              </linearGradient>
            </defs>

            {/* Metal rim bottom */}
            <path d="M 12 210 Q 50 216 88 210 L 88 214 Q 50 218 12 214 Z" fill="url(#metal-lid)" />
            <path d="M 12 210 Q 50 215 88 210" fill="none" stroke="#666" strokeWidth="0.5" />

            {/* Can Body */}
            <path d="M 12 16 Q 50 21 88 16 L 88 210 Q 50 215 12 210 Z" fill={`url(#${styleConfig.gradientId})`} />

            {/* Metallic can shine wrap */}
            <path d="M 12 16 Q 50 21 88 16 L 88 210 Q 50 215 12 210 Z" fill="url(#can-shade)" />

            {/* Futuristic floating overlay graphics for Creations */}
            <g opacity="0.45">
              <circle cx="35" cy="80" r="15" fill="none" stroke="#FFF" strokeWidth="0.75" strokeDasharray="3 3" />
              <circle cx="65" cy="140" r="22" fill="none" stroke="#FFF" strokeWidth="0.5" />
              <path d="M 20 180 L 80 120" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              <path d="M 15 120 C 35 150, 65 110, 85 140" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            </g>

            {/* Classic diagonal ribbon overlay */}
            <path d="M 12 135 C 30 145, 60 125, 88 132" fill="none" stroke="#FFF" strokeWidth="5" opacity="0.25" />
            <path d="M 12 140 C 35 152, 65 130, 88 138" fill="none" stroke="#FFF" strokeWidth="2.5" opacity="0.35" />

            {/* Can Logo/Script */}
            <g transform="translate(50, 110) rotate(-90)">
              <text
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="900"
                fontFamily="'Brush Script MT', 'Playfair Display', cursive, sans-serif"
                letterSpacing="1.2"
                style={{ filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.5))' }}
              >
                {styleConfig.labelText}
              </text>
              <text
                y="14"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="5"
                fontWeight="800"
                fontFamily="system-ui, sans-serif"
                letterSpacing="1.5"
                opacity="0.9"
              >
                {styleConfig.labelSubText}
              </text>
            </g>

            {/* Metal rim top */}
            <path d="M 12 16 Q 50 21 88 16 L 88 12 Q 50 17 12 12 Z" fill="url(#metal-lid)" />
            
            {/* Can lid and ring pull top outline */}
            <ellipse cx="50" cy="12" rx="38" ry="4" fill="url(#metal-lid)" stroke="#888" strokeWidth="0.5" />
            <ellipse cx="50" cy="12" rx="30" ry="2" fill="none" stroke="#444" strokeWidth="0.5" opacity="0.5" />

            {/* Condensation microdroplets on the can */}
            {isHovered && droplets.map(drop => (
              <circle
                key={drop.id}
                cx={drop.cx}
                cy={drop.cy + 5}
                r={drop.r}
                fill="rgba(255,255,255,0.7)"
                style={{ filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(0,0,0,0.3))' }}
              />
            ))}
          </svg>
        </motion.div>
      </div>
    );
  }

  // Else, return Classic 2.5D elegant Glass Contour BOTTLE representation
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Soft background aura glow */}
      <motion.div
        animate={{
          scale: isHovered ? 1.3 : 0.9,
          opacity: isHovered ? 0.75 : 0.25
        }}
        transition={{ duration: 0.4 }}
        className="absolute w-3/4 h-3/4 rounded-full filter blur-xl -z-10 pointer-events-none"
        style={{ backgroundColor: styleConfig.glowColor }}
      />

      <motion.div
        animate={enableFloat ? {
          rotate: [springRotation - 1, springRotation + 2, springRotation - 1],
          y: isHovered ? -14 : [0, -8, 0],
          scale: isHovered ? 1.08 : 1
        } : {
          rotate: springRotation,
          y: isHovered ? -14 : 0,
          scale: isHovered ? 1.08 : 1
        }}
        transition={enableFloat ? {
          y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
          scale: { type: 'spring', stiffness: 220, damping: 15 }
        } : { type: 'spring', stiffness: 220, damping: 15 }}
        className="relative w-full h-full max-w-[120px] aspect-[1/3.2]"
      >
        <svg viewBox="0 0 100 320" className="w-full h-full drop-shadow-2xl">
          <defs>
            {/* Shading, highlight & glass refraction gradient vectors */}
            <linearGradient id="glass-specular" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
              <stop offset="12%" stopColor="rgba(255,255,255,0.25)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.02)" />
              <stop offset="65%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="85%" stopColor="rgba(255,255,255,0.4)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
            </linearGradient>

            <linearGradient id="liquid-shading" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.6)" />
              <stop offset="20%" stopColor="transparent" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="80%" stopColor="transparent" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.75)" />
            </linearGradient>

            <linearGradient id="cap-shading" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.35)" />
              <stop offset="35%" stopColor="rgba(255,255,255,0.65)" />
              <stop offset="65%" stopColor="rgba(255,255,255,0.15)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.55)" />
            </linearGradient>
          </defs>

          {/* BACKGROUND LIQUID SHAPE (only where transparent glass is visible) */}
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
            fill={styleConfig.liquidColor}
          />

          {/* Carbonated bubbles rising inside */}
          {type !== 'sprite' && bubbles.map(bubble => (
            <motion.circle
              key={bubble.id}
              cx={bubble.cx}
              cy={bubble.cy}
              r={bubble.r}
              fill="rgba(244, 180, 0, 0.45)"
              opacity="0.8"
              animate={{
                cy: [bubble.cy, bubble.cy - 70],
                opacity: [0, 0.8, 0],
                x: [0, (Math.random() - 0.5) * 6, 0]
              }}
              transition={{
                duration: bubble.duration,
                repeat: Infinity,
                delay: bubble.delay,
                ease: 'linear'
              }}
            />
          ))}

          {/* CLASSIC GLASS TILT SHAPE */}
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
            fill={styleConfig.glassTint}
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1.2"
          />

          {/* INNER GLASS REFRACTION RIDGES (The vertical flutes on Coke bottle glass) */}
          <g stroke="rgba(255, 255, 255, 0.18)" fill="none" strokeWidth="0.8">
            <path d="M 37 105 C 39 125, 39 135, 37 155" />
            <path d="M 43 103 C 45 125, 45 135, 43 157" />
            <path d="M 50 102 C 50 125, 50 135, 50 158" />
            <path d="M 57 103 C 55 125, 55 135, 57 157" />
            <path d="M 63 105 C 61 125, 61 135, 63 155" />

            {/* Bottom Flutes */}
            <path d="M 33 220 C 31 245, 35 265, 37 295" />
            <path d="M 42 218 C 42 245, 44 265, 45 298" />
            <path d="M 50 216 C 50 245, 50 265, 50 300" />
            <path d="M 58 218 C 58 245, 56 265, 55 298" />
            <path d="M 67 220 C 69 245, 65 265, 63 295" />
          </g>

          {/* Glass shading overlay */}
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
            fill="url(#glass-specular)"
          />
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
            fill="url(#liquid-shading)"
          />

          {/* COCA COLA RED WRAP LABEL (Contoured around middle twist) */}
          <path
            d="M 31.8 171 
               C 31.8 171, 28.5 180, 28 185 
               C 27.5 190, 27 197, 27 204
               L 73 204
               C 73 197, 72.5 190, 72 185
               C 71.5 180, 68.2 171, 68.2 171
               Z"
            fill={styleConfig.labelColor}
          />
          {/* Subtle label lighting */}
          <path
            d="M 31.8 171 C 31.8 171, 28.5 180, 28 185 C 27.5 190, 27 197, 27 204 L 73 204 C 73 197, 72.5 190, 72 185 C 71.5 180, 68.2 171, 68.2 171 Z"
            fill="url(#glass-specular)"
            opacity="0.35"
          />

          {/* White Brand Script on the Label */}
          <g transform="translate(50, 187)">
            <text
              textAnchor="middle"
              fill={styleConfig.labelColor === '#FDF5E6' ? '#5C3A21' : '#FFFFFF'}
              fontSize="10"
              fontWeight="900"
              fontFamily="'Brush Script MT', 'Playfair Display', cursive, sans-serif"
              letterSpacing="0.5"
            >
              {styleConfig.labelText}
            </text>
            <text
              y="11"
              textAnchor="middle"
              fill={styleConfig.labelColor === '#FDF5E6' ? '#5C3A21' : '#FFFFFF'}
              fontSize="3.2"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.8"
              opacity="0.85"
            >
              {styleConfig.labelSubText}
            </text>
          </g>

          {/* GLASS BOTTLE CAP (Crown cork cap) */}
          <path
            d="M 37.5 31 
               L 62.5 31 
               C 63.5 35, 63.5 37, 61.5 40
               L 38.5 40
               C 36.5 37, 36.5 35, 37.5 31 Z"
            fill={styleConfig.capColor}
          />
          <path
            d="M 37.5 31 L 62.5 31 C 63.5 35, 63.5 37, 61.5 40 L 38.5 40 C 36.5 37, 36.5 35, 37.5 31 Z"
            fill="url(#cap-shading)"
          />
          {/* Ridges on crown cork cap */}
          <g stroke="rgba(0,0,0,0.3)" strokeWidth="0.8">
            <line x1="41" y1="31" x2="40" y2="40" />
            <line x1="44" y1="31" x2="44" y2="40" />
            <line x1="47" y1="31" x2="47" y2="40" />
            <line x1="50" y1="31" x2="50" y2="40" />
            <line x1="53" y1="31" x2="53" y2="40" />
            <line x1="56" y1="31" x2="56" y2="40" />
            <line x1="59" y1="31" x2="60" y2="40" />
          </g>

          {/* Condensation droplets */}
          {isHovered && droplets.map(drop => (
            <circle
              key={drop.id}
              cx={drop.cx}
              cy={drop.cy}
              r={drop.r}
              fill="rgba(255,255,255,0.6)"
              style={{ filter: 'drop-shadow(0.5px 0.5px 0.5px rgba(0,0,0,0.25))' }}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
};
