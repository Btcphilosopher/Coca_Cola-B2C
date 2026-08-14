import React, { useState } from 'react';
import { Mail, ArrowRight, Instagram, Youtube, Facebook, Twitter, Globe, ExternalLink } from 'lucide-react';
import { audioService } from '../lib/audio';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
    audioService.playPop(); // click pop sound
    setTimeout(() => {
      audioService.playSuccess();
      setEmail('');
    }, 200);

    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#F40009] text-white pt-20 pb-10 relative select-none">
      
      {/* Decorative Wave Overlay vector (simulates bubbling fluid boundary) */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-100 to-transparent opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/15 pb-16">
          
          {/* Column 1: Editorial Newsletter Stay Inspired */}
          <div id="footer-newsletter" className="md:col-span-4 space-y-4 text-left">
            <h3 className="text-xl font-black tracking-tight uppercase">
              Stay Inspired
            </h3>
            <p className="text-xs text-white/85 leading-relaxed font-semibold">
              Sign up for news, limited-edition Creations, loyalty rewards, and early access code vaults.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative flex items-center">
                <Mail className="absolute left-4 text-white/60" size={16} />
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 pl-11 pr-12 text-xs font-bold text-white placeholder-white/50 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                />
                
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-white text-red-600 rounded-xl hover:bg-red-50 hover:scale-105 active:scale-90 transition-all cursor-pointer"
                >
                  <ArrowRight size={13} />
                </button>
              </div>

              {isSubscribed && (
                <p className="text-[10px] font-black text-white bg-white/15 py-1 px-3.5 rounded-full w-max animate-pulse">
                  ✓ Sparkly welcome email dispatched!
                </p>
              )}
            </form>
          </div>

          {/* Spacer / blank column */}
          <div className="hidden md:block md:col-span-1" />

          {/* Sitemaps */}
          <div className="grid grid-cols-3 gap-6 md:col-span-7 text-left">
            
            {/* Sitemap 1: Explore */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black tracking-widest text-white/60 uppercase">
                Explore
              </h4>
              <ul className="space-y-2.5 text-xs font-bold text-white/90">
                <li><a href="#products" className="hover:underline">Products</a></li>
                <li><a href="#discover" className="hover:underline">Coca-Cola Creations</a></li>
                <li><a href="#discover" className="hover:underline">Discover</a></li>
                <li><a href="#sustainability" className="hover:underline">Sustainability</a></li>
                <li><a href="#shop" className="hover:underline">Shop Online</a></li>
              </ul>
            </div>

            {/* Sitemap 2: Help Desk */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black tracking-widest text-white/60 uppercase">
                Help
              </h4>
              <ul className="space-y-2.5 text-xs font-bold text-white/90">
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Our support team is active 24/7. Reach us at help@coca-cola.com'); }} className="hover:underline">Contact Us</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('FAQ list: Shipping, returns, custom engraving options.'); }} className="hover:underline">FAQs</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Free circular shipping within 3-5 days across all regions.'); }} className="hover:underline">Delivery</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('WCAG AA compliant visual reader supports present.'); }} className="hover:underline">Accessibility</a></li>
              </ul>
            </div>

            {/* Sitemap 3: Connect Channels */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black tracking-widest text-white/60 uppercase">
                Connect
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { name: 'Instagram', icon: <Instagram size={14} />, url: 'https://instagram.com' },
                  { name: 'Youtube', icon: <Youtube size={14} />, url: 'https://youtube.com' },
                  { name: 'Facebook', icon: <Facebook size={14} />, url: 'https://facebook.com' },
                  { name: 'Twitter', icon: <Twitter size={14} />, url: 'https://x.com' }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit our ${social.name}`}
                    className="p-2.5 rounded-full bg-white/10 hover:bg-white hover:text-red-600 transition-all cursor-pointer inline-block"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Legal copyrights section with Coca-Cola Logo footer crown */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/75 font-semibold text-center select-none">
          
          {/* Logo element */}
          <div className="flex items-center gap-1 select-none">
            <span
              className="text-white font-black text-4xl tracking-tight"
              style={{ fontFamily: "'Brush Script MT', 'Playfair Display', cursive, sans-serif" }}
            >
              Coca-Cola
            </span>
            <span className="text-[7px] font-bold self-start mt-2">®</span>
          </div>

          <div className="space-y-1 md:text-right">
            <p>© 2026 The Coca-Cola Company. All rights reserved.</p>
            <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1.5 text-[10px] text-white/50 font-bold uppercase mt-1">
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Privacy Policy</a>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Terms of Use</a>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Cookie Settings</a>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Sitemap</a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};
