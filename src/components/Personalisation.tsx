import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ProductImage } from './ProductImage';
import { Sparkles, ShoppingBag, RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';
import { audioService } from '../lib/audio';
import { Product } from '../types';

interface PersonalisationProps {
  onAddCustomBottle: (customConfig: {
    name: string;
    message: string;
    color: string;
    occasion: string;
  }, price: number) => void;
}

export const Personalisation: React.FC<PersonalisationProps> = ({ onAddCustomBottle }) => {
  const [name, setName] = useState("TOM'S COKE");
  const [message, setMessage] = useState("REAL MAGIC");
  const [accentColor, setAccentColor] = useState("#F40009");
  const [occasion, setOccasion] = useState("Friendship");
  const [rotation, setRotation] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const colorsList = [
    { name: 'Classic Red', hex: '#F40009' },
    { name: 'Cosmic Purple', hex: '#8A2BE2' },
    { name: 'Vanilla Gold', hex: '#D2B48C' },
    { name: 'Emerald Green', hex: '#008B45' },
    { name: 'Sleek Black', hex: '#111111' }
  ];

  const occasionsList = [
    'Friendship',
    'Celebration',
    'Retro Vibes',
    'Birthday Bash',
    'Summer Splash'
  ];

  const handleReset = () => {
    setName("TOM'S COKE");
    setMessage("REAL MAGIC");
    setAccentColor("#F40009");
    setOccasion("Friendship");
    setRotation(0);
    setIsSaved(false);
    audioService.playClick();
  };

  const handleCreateBottle = () => {
    setIsSaved(true);
    audioService.playPop(); // click pop sound
    setTimeout(() => {
      audioService.playSuccess();
    }, 200);

    // Call main app handler
    onAddCustomBottle({
      name: name.toUpperCase(),
      message: message.toUpperCase(),
      color: accentColor,
      occasion
    }, 4.99); // custom premium bottle price

    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <section id="personalise" className="py-20 bg-white border-b border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-left mb-12">
          <span className="text-[10px] font-black tracking-[0.25em] text-red-600 uppercase">
            EXPERIENCE STUDIO
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-1">
            Make It Yours
          </h2>
          <p className="text-xs text-gray-500 mt-2 max-w-md leading-relaxed font-semibold">
            Engrave a glass contour bottle with your name, pick limited-edition label aesthetics, specify your message, and order a physical heirloom or digital asset.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left panel: Interactive live rotating preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            <div className="relative w-full aspect-[1/1.2] flex items-center justify-center p-8 bg-gradient-to-b from-gray-50 to-gray-100/40 rounded-3xl border border-gray-100/30 overflow-hidden">
              {/* Laser scan animation line */}
              <motion.div
                animate={{
                  y: ['-100%', '300%']
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_12px_#F40009] z-20 pointer-events-none opacity-60"
              />

              <ProductImage
                type="personalize"
                isHovered={true}
                enableFloat={true}
                customLabelText={name.toUpperCase()}
                customAccentColor={accentColor}
                interactiveRotation={rotation}
                className="w-full h-full max-h-[260px]"
              />

              {/* Dynamic occasion badge floating overlay */}
              <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full shadow border border-gray-100 text-[8px] font-black tracking-widest text-gray-600 uppercase">
                🏷️ {occasion} Edition
              </div>
            </div>

            {/* Rotation slider */}
            <div className="w-full mt-5">
              <label className="block text-[10px] font-bold text-gray-400 tracking-wider text-center uppercase">
                Rotate preview container ({rotation}°)
              </label>
              <input
                type="range"
                min="-60"
                max="60"
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-full accent-red-600 h-1 bg-gray-100 rounded-lg cursor-pointer mt-1.5"
              />
            </div>

          </div>

          {/* Right panel: Customisation Input Form controls */}
          <div className="lg:col-span-7 bg-gray-50 border border-gray-150 rounded-3xl p-6 sm:p-8 space-y-6 text-left">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Name Engraving */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                  Label Engraving Name (Max 12 Chars)
                </label>
                <input
                  type="text"
                  maxLength={12}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-4 text-xs font-bold text-black focus:outline-none focus:border-red-500 uppercase"
                />
              </div>

              {/* Tag message */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">
                  Engraving Tag Message
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl py-2.5 px-4 text-xs font-bold text-black focus:outline-none focus:border-red-500 uppercase"
                />
              </div>

            </div>

            {/* Accent Color Pickers */}
            <div>
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2.5">
                Accent Label Color Template
              </span>
              <div className="flex flex-wrap gap-3">
                {colorsList.map((col) => (
                  <button
                    key={col.hex}
                    onClick={() => {
                      setAccentColor(col.hex);
                      audioService.playClick();
                    }}
                    className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      accentColor === col.hex
                        ? 'border-red-500 bg-white text-red-600 shadow-sm'
                        : 'border-gray-200 bg-white text-gray-700'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: col.hex }} />
                    <span>{col.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Occasions Picker */}
            <div>
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2.5">
                Ocassion Theme Background
              </span>
              <div className="flex flex-wrap gap-2">
                {occasionsList.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => {
                      setOccasion(occ);
                      audioService.playClick();
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      occasion === occ
                        ? 'bg-stone-900 text-white shadow-md'
                        : 'bg-white hover:bg-gray-150 text-gray-600 border border-gray-200'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom pricing help tag */}
            <div className="p-4 bg-red-50/40 border border-red-100 rounded-2xl flex items-start gap-3">
              <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-black">Personalized Contour Heirloom Pricing</h4>
                <p className="text-[10px] font-semibold text-gray-500 mt-1 leading-normal">
                  Custom engraved Georgia glass bottles are hand-crafted by Coca-Cola glasssmiths. Includes classic wood presentation chest, standard premium pricing applies ($4.99).
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
              
              <button
                onClick={handleReset}
                className="p-3 bg-white hover:bg-gray-100 text-gray-500 border border-gray-200 rounded-xl transition-all cursor-pointer"
                title="Reset customization config"
              >
                <RotateCcw size={14} />
              </button>

              <button
                onClick={handleCreateBottle}
                disabled={isSaved}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-emerald-600 text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/10 active:scale-[0.98]"
              >
                {isSaved ? <CheckCircle size={14} /> : <Sparkles size={14} />}
                <span>{isSaved ? "Saved to your bag!" : "Engrave & Add Custom Bottle"}</span>
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
