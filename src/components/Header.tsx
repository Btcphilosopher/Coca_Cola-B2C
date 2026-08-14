import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartCount: number;
  onCartToggle: () => void;
  onTabChange: (tab: string) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onCartToggle,
  onTabChange,
  activeTab
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Monitor scroll for header compression
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Products', id: 'products' },
    { label: 'Discover', id: 'discover' },
    { label: 'Coca-Cola Creations', id: 'creations' },
    { label: 'Sustainability', id: 'sustainability' },
    { label: 'Shop', id: 'shop' }
  ];

  const handleNavClick = (id: string) => {
    onTabChange(id);
    setIsMobileMenuOpen(false);
    // Smooth scroll to the corresponding section if on the home page, or change active tab
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSignInOpen(false);
      alert(`Welcome back! Signed in securely.`);
    }, 1000);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md py-2.5 shadow-lg border-b border-gray-100'
            : 'bg-white py-4 border-b border-gray-100/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo - Classical Red Script Coca-Cola */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-1 cursor-pointer select-none"
          >
            <span 
              className="text-red-600 font-black text-2xl sm:text-3xl tracking-tight"
              style={{
                fontFamily: "'Brush Script MT', 'Playfair Display', cursive, sans-serif",
                textShadow: '0.5px 0.5px 0px rgba(0,0,0,0.1)'
              }}
            >
              Coca-Cola
            </span>
            <span className="text-[7px] font-bold text-red-600 self-start mt-2">®</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-bold tracking-wide transition-colors uppercase ${
                  activeTab === item.id
                    ? 'text-red-600 font-extrabold'
                    : 'text-black hover:text-red-600'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Control Utility Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search site"
              className="p-2 text-black hover:text-red-600 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            >
              <Search size={19} />
            </button>

            {/* Profile Sign-In Trigger */}
            <button
              onClick={() => setIsSignInOpen(true)}
              aria-label="User Account"
              className="p-2 text-black hover:text-red-600 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            >
              <User size={19} />
            </button>

            {/* Shopping Bag Trigger with dynamic badge counter */}
            <button
              onClick={onCartToggle}
              aria-label="Shopping Cart"
              className="p-2 text-black hover:text-red-600 hover:bg-gray-100 rounded-full transition-all relative cursor-pointer"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px] font-black"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-black hover:text-red-600 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-inner"
            >
              <div className="px-4 pt-3 pb-6 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-black tracking-wider uppercase transition-colors ${
                      activeTab === item.id
                        ? 'bg-red-50 text-red-600'
                        : 'text-black hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Interactive Search Modal Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-6 w-full max-w-xl shadow-2xl relative border border-gray-100"
            >
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
              
              <h3 className="text-lg font-black tracking-wider uppercase text-black mb-3">
                Discover the magic
              </h3>
              
              <div className="relative flex items-center mt-2">
                <Search className="absolute left-4 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search products, limited releases, recipes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-3.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-red-500 focus:bg-white transition-all text-black"
                  autoFocus
                />
              </div>

              <div className="mt-5">
                <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                  Trending searches
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Y3000 Zero', 'Retro Cooler', 'Georgia Glass', 'Starlight', 'Zero Sugar Cherry'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-red-50 hover:text-red-600 rounded-full text-xs font-bold text-gray-700 transition-all cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile/Sign-In Modal Overlay */}
      <AnimatePresence>
        {isSignInOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative border border-gray-100 text-black"
            >
              <button
                onClick={() => setIsSignInOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="text-center mb-6">
                <span className="text-red-600 font-black text-3xl" style={{ fontFamily: "'Brush Script MT', 'Playfair Display', cursive, sans-serif" }}>
                  Coca-Cola
                </span>
                <h3 className="text-xl font-extrabold tracking-tight mt-2">
                  Sign in to your account
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Save customized bottles, track orders, and get Creations notifications.
                </p>
              </div>

              <form onSubmit={handleSignInSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? "Signing in..." : "Secure Sign In"}
                  <ArrowRight size={14} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
