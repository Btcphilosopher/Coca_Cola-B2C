import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Navigation, Phone, Clock, Compass } from 'lucide-react';
import { STORES } from '../data';
import { audioService } from '../lib/audio';

export const StoreFinder: React.FC = () => {
  const [postcode, setPostcode] = useState('');
  const [activeStoreId, setActiveStoreId] = useState<string>('store-1');
  const [isLoading, setIsLoading] = useState(false);
  const [filteredStores, setFilteredStores] = useState(STORES);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postcode) {
      setFilteredStores(STORES);
      return;
    }
    setIsLoading(true);
    audioService.playClick();

    setTimeout(() => {
      setIsLoading(false);
      // Simulate postcode filter
      const term = postcode.toLowerCase().trim();
      const match = STORES.filter(s => 
        s.postcode.toLowerCase().includes(term) || 
        s.city.toLowerCase().includes(term) ||
        s.name.toLowerCase().includes(term)
      );
      setFilteredStores(match.length > 0 ? match : STORES);
    }, 800);
  };

  const handleUseLocation = () => {
    setIsLoading(true);
    audioService.playPop(); // sound feedback
    setTimeout(() => {
      setIsLoading(false);
      setPostcode('W1F 0UA');
      setFilteredStores(STORES);
      setActiveStoreId('store-1');
      alert(`Located you near Wardour St, London! Showing nearest stores.`);
    }, 1200);
  };

  const handleSelectStore = (storeId: string) => {
    setActiveStoreId(storeId);
    audioService.playClink(); // glass clink sound
  };

  return (
    <section id="store-finder" className="py-20 bg-white border-b border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <span className="text-[10px] font-black tracking-[0.25em] text-red-600 uppercase">
            RETAIL LOCATOR
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black mt-1">
            Find your Coca-Cola
          </h2>
          <p className="text-xs text-gray-500 mt-2 max-w-md leading-relaxed font-semibold">
            Locate authorized wholesalers, vending vaults, and premium concept stores stocking classical contours and exclusive Creations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Postcode form & retailers list */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Postcode Search Form */}
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="relative flex-1 flex items-center">
                <MapPin className="absolute left-4 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Enter postcode, street, or city"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 pl-11 pr-4 text-xs font-semibold focus:outline-none focus:border-red-500 focus:bg-white text-black transition-all"
                />
              </div>

              <button
                type="submit"
                className="px-5 bg-red-600 text-white hover:bg-black rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center"
              >
                <Search size={14} />
              </button>

              <button
                type="button"
                onClick={handleUseLocation}
                title="Use Current Location"
                className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl transition-all cursor-pointer"
              >
                <Navigation size={14} className="animate-pulse" />
              </button>
            </form>

            {/* List View of Retailers */}
            <div className="flex-1 overflow-y-auto max-h-[360px] space-y-3 pr-2 scrollbar-thin">
              {isLoading ? (
                <div className="py-12 text-center text-xs text-gray-400 font-bold uppercase tracking-widest animate-pulse">
                  Querying retail satellite grid...
                </div>
              ) : filteredStores.length === 0 ? (
                <div className="py-12 text-center text-xs text-gray-400 font-semibold uppercase tracking-widest">
                  No stores found near search term.
                </div>
              ) : (
                filteredStores.map((store) => {
                  const isActive = store.id === activeStoreId;
                  return (
                    <div
                      key={store.id}
                      onClick={() => handleSelectStore(store.id)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                        isActive
                          ? 'border-red-500 bg-red-50/20 shadow-sm'
                          : 'border-gray-100 hover:border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-black text-black">
                          {store.name}
                        </h4>
                        <span className="text-[9px] font-black tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded-full uppercase">
                          {store.distance}
                        </span>
                      </div>
                      
                      <p className="text-[11px] text-gray-500 mt-1 font-semibold">
                        {store.address}, {store.city} ({store.postcode})
                      </p>

                      <div className="mt-3 flex items-center gap-4 text-[10px] text-gray-400 font-bold border-t border-gray-100/50 pt-2.5">
                        <span className="flex items-center gap-1">
                          <Phone size={10} />
                          <span>{store.phone}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={10} />
                          <span>{store.hours}</span>
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>

          {/* Right panel: Custom interactive vector map with Coke Bottle-Cap Pins! */}
          <div className="lg:col-span-7 h-[420px] bg-gray-50 border border-gray-100 rounded-3xl overflow-hidden relative">
            
            {/* Stylized vector map grid background */}
            <div className="absolute inset-0 pointer-events-none opacity-40">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
                {/* Horizontal map grids */}
                <line x1="0" y1="20" x2="100" y2="20" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="0" y1="40" x2="100" y2="40" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="0" y1="60" x2="100" y2="60" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="0" y1="80" x2="100" y2="80" stroke="#E2E8F0" strokeWidth="0.25" />
                {/* Vertical grid outlines */}
                <line x1="20" y1="0" x2="20" y2="100" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="40" y1="0" x2="40" y2="100" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="60" y1="0" x2="60" y2="100" stroke="#E2E8F0" strokeWidth="0.25" />
                <line x1="80" y1="0" x2="80" y2="100" stroke="#E2E8F0" strokeWidth="0.25" />
                
                {/* Simulated stylized roads */}
                <path d="M 10 0 C 30 40, 50 60, 100 80" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
                <path d="M 0 50 C 50 50, 70 30, 100 20" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
                <path d="M 30 100 C 40 60, 60 40, 70 0" fill="none" stroke="#CBD5E1" strokeWidth="2.0" />

                {/* River Thames simulation */}
                <path d="M 0 85 C 40 80, 50 90, 100 70" fill="none" stroke="#93C5FD" strokeWidth="5.0" />
              </svg>
            </div>

            {/* Render Bottle-Cap Pin markers for stores */}
            {filteredStores.map((store) => {
              const isActive = store.id === activeStoreId;
              
              return (
                <div
                  key={store.id}
                  onClick={() => handleSelectStore(store.id)}
                  className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${store.coordinates.x}%`, top: `${store.coordinates.y}%` }}
                >
                  <div className="relative flex flex-col items-center">
                    
                    {/* Ring ping pulsing under active cap */}
                    {isActive && (
                      <span className="absolute w-8 h-8 rounded-full bg-red-500/25 animate-ping -z-10" />
                    )}

                    {/* RED COKE BOTTLE-CAP PIN */}
                    <div className={`w-8 h-8 rounded-full shadow-md flex items-center justify-center border border-white transition-transform ${
                      isActive ? 'scale-125 bg-red-600' : 'scale-100 bg-stone-800 hover:bg-red-500'
                    }`}>
                      {/* Bottle Cap design ribs (vertical strokes inside) */}
                      <svg viewBox="0 0 20 20" className="w-5 h-5 text-white">
                        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1.2" />
                        <text x="10" y="12" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="900" fontFamily="sans-serif">
                          Coke
                        </text>
                      </svg>
                    </div>

                    {/* Store Title Popup Indicator tag */}
                    <div className="absolute top-9 bg-black/85 text-[8px] font-black text-white px-2 py-0.5 rounded-md whitespace-nowrap shadow opacity-0 group-hover:opacity-100 transition-opacity z-20 uppercase tracking-widest border border-white/10">
                      {store.name.replace('Coca-Cola', 'Coke')}
                    </div>

                  </div>
                </div>
              );
            })}

            {/* Centered compass rose graphic indicator */}
            <div className="absolute bottom-4 right-4 pointer-events-none opacity-45 flex items-center gap-1 font-mono text-[9px] text-gray-400 font-bold uppercase tracking-wider bg-white/80 px-2 py-1 rounded-md border border-gray-100">
              <Compass size={11} className="animate-spin" style={{ animationDuration: '30s' }} />
              <span>GRID N-1.2</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
