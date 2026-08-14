/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Discover } from './components/Discover';
import { Creations } from './components/Creations';
import { Personalisation } from './components/Personalisation';
import { Shop } from './components/Shop';
import { StoreFinder } from './components/StoreFinder';
import { Sustainability } from './components/Sustainability';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductDrawer } from './components/ProductDrawer';
import { CartItem, Product } from './types';
import { audioService } from './lib/audio';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, ArrowRight, X } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState('hero');
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);
  const [checkoutOrderNumber, setCheckoutOrderNumber] = useState('');

  // Auto-track the scroll position to highlight the appropriate active nav tab
  useEffect(() => {
    const sectionIds = ['hero', 'products', 'discover', 'creations', 'personalise', 'shop', 'store-finder', 'sustainability'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            // Map sub-ids to header navigation tabs
            if (id === 'personalise') {
              setActiveTab('personalise');
            } else if (id === 'store-finder') {
              setActiveTab('shop');
            } else {
              setActiveTab(id);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const handleAddToBag = (product: Product, quantity: number = 1) => {
    audioService.playPop();
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && !item.customization
      );

      if (existingIndex > -1) {
        const next = [...prevItems];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }

      return [
        ...prevItems,
        {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity,
        },
      ];
    });
  };

  const handleAddCustomBottle = (
    customConfig: {
      name: string;
      message: string;
      color: string;
      occasion: string;
    },
    price: number
  ) => {
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      name: `Custom Contour Bottle (${customConfig.name})`,
      tagline: `Engraved: "${customConfig.message}"`,
      description: `Bespoke Georgia Green contour glass customized with "${customConfig.name}" and engraved label message: "${customConfig.message}". Includes signature display chest.`,
      price: price,
      category: 'limited',
      image: 'personalize',
      color: customConfig.color,
      textColor: 'text-white',
      sizes: ['Georgia Green Contour Glass'],
      ingredients: 'Coca-Cola Classic Formula',
      nutrition: {
        calories: '139 kcal',
        totalFat: '0g',
        sodium: '0.05g',
        totalCarb: '35g',
        sugars: '35g',
        protein: '0g',
      },
      rating: 5.0,
    };

    setCartItems((prev) => [
      ...prev,
      {
        id: customProduct.id,
        product: customProduct,
        quantity: 1,
        customization: customConfig,
      },
    ]);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    const orderNum = `CC-${Math.floor(100000 + Math.random() * 900000)}`;
    setCheckoutOrderNumber(orderNum);
    setIsCartOpen(false);
    audioService.playPop();
    setTimeout(() => {
      audioService.playSuccess();
      setShowCheckoutSuccess(true);
    }, 250);
  };

  const handleCloseCheckoutSuccess = () => {
    setCartItems([]);
    setShowCheckoutSuccess(false);
    audioService.playClick();
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleExploreProducts = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans relative overflow-x-hidden selection:bg-red-600 selection:text-white">
      {/* Immersive Audio Status Pill Indicator */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <div className="px-3 py-1.5 bg-black/85 backdrop-blur-md rounded-full border border-white/10 text-[9px] font-black tracking-widest text-white/80 uppercase flex items-center gap-1.5 shadow-lg shadow-black/40">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          <span>Real Magic Synth Engaged</span>
        </div>
      </div>

      <Header
        cartCount={totalCartCount}
        onCartToggle={() => {
          setIsCartOpen(!isCartOpen);
          audioService.playClick();
        }}
        onTabChange={handleTabChange}
        activeTab={activeTab}
      />

      <main>
        {/* Hero Slide Canvas */}
        <Hero onExploreProducts={handleExploreProducts} />

        {/* Featured Products Showcase Section */}
        <FeaturedProducts
          onQuickView={(p) => {
            setSelectedProduct(p);
            audioService.playClick();
          }}
          onAddToBag={(p) => handleAddToBag(p, 1)}
        />

        {/* Editorial Discover Section */}
        <Discover />

        {/* Creations Limited Universe Section */}
        <Creations onAddToBag={(p) => handleAddToBag(p, 1)} />

        {/* Customization Experience Studio */}
        <Personalisation onAddCustomBottle={handleAddCustomBottle} />

        {/* Store Catalog Shop */}
        <Shop
          onQuickView={(p) => {
            setSelectedProduct(p);
            audioService.playClick();
          }}
          onAddToBag={(p) => handleAddToBag(p, 1)}
        />

        {/* Retail Locator Map */}
        <StoreFinder />

        {/* Ecological Sustainability Accomplishments */}
        <Sustainability />
      </main>

      <Footer />

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => {
          setIsCartOpen(false);
          audioService.playClick();
        }}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* Detailed Product Modal Drawer Overlay */}
      <ProductDrawer
        product={selectedProduct}
        onClose={() => {
          setSelectedProduct(null);
          audioService.playClick();
        }}
        onAddToBag={(product, qty) => {
          handleAddToBag(product, qty);
          setSelectedProduct(null);
        }}
      />

      {/* Cinematic Checkout Success Modal Dialog */}
      <AnimatePresence>
        {showCheckoutSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 text-center text-black overflow-hidden"
            >
              {/* Top red ribbon */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-600" />

              <div className="w-16 h-16 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-6">
                <Check size={28} strokeWidth={2.5} className="animate-bounce" />
              </div>

              <span className="text-[10px] font-black tracking-[0.25em] text-red-600 uppercase">
                ORDER REGISTERED
              </span>

              <h3 className="text-2xl font-black tracking-tight mt-1.5 text-black">
                Enjoy the feeling!
              </h3>

              <p className="text-xs text-gray-500 mt-3 font-medium leading-relaxed">
                Your order <strong className="text-black font-extrabold">{checkoutOrderNumber}</strong> has been secured successfully. You will receive an email confirmation soon. Real magic is on its way to you!
              </p>

              <div className="mt-6 bg-gray-50 border border-gray-100 rounded-2xl p-4 text-left font-mono text-[10px] text-gray-500 space-y-1">
                <div className="flex justify-between">
                  <span>DISPATCH:</span>
                  <span className="text-black font-bold">ALPHA SATELLITE</span>
                </div>
                <div className="flex justify-between">
                  <span>SHIPPING SPEED:</span>
                  <span className="text-emerald-600 font-bold">ICE-COLD FAST</span>
                </div>
              </div>

              <button
                onClick={handleCloseCheckoutSuccess}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 px-6 rounded-2xl text-xs uppercase tracking-widest mt-8 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/10 active:scale-[0.98]"
              >
                <span>Perfect, Thank You</span>
                <ArrowRight size={14} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
