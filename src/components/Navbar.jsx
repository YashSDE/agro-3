import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Heart, User, Menu, X, ChevronDown, Bell } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';

export default function Navbar({ onShopNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'py-2 shadow-2xl'
            : 'py-3'
        }`}
        style={{
          background: scrolled
            ? 'rgba(250, 247, 240, 0.97)'
            : 'rgba(250, 247, 240, 0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: scrolled ? '1px solid rgba(45, 106, 79, 0.12)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 flex-shrink-0 group">
              <div
                className="relative"
                style={{
                  width: scrolled ? 36 : 44,
                  height: scrolled ? 36 : 44,
                  transition: 'all 0.4s ease',
                }}
              >
                <img
                  src="/images/logo.png"
                  alt="AgroVedika"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:block">
                <span
                  className="font-display font-bold text-leaf leading-none block"
                  style={{
                    fontSize: scrolled ? '1.1rem' : '1.3rem',
                    transition: 'font-size 0.4s ease',
                    color: '#1b4332',
                  }}
                >
                  AgroVedika
                </span>
                <span className="text-xs text-muted font-mono tracking-wider" style={{ color: '#6b7c6b' }}>
                  Farm to Future
                </span>
              </div>
            </a>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-auto hidden sm:block">
              <div
                className={`relative flex items-center rounded-2xl transition-all duration-300 ${
                  searchFocused ? 'shadow-lg' : 'shadow-sm'
                }`}
                style={{
                  background: searchFocused ? '#fff' : '#f0ebe0',
                  border: searchFocused ? '2px solid #40916c' : '2px solid transparent',
                }}
              >
                <Search
                  size={18}
                  className="absolute left-4 transition-colors"
                  style={{ color: searchFocused ? '#2d6a4f' : '#6b7c6b' }}
                />
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  placeholder="Search seeds, fertilizers, pesticides, equipment..."
                  className="w-full bg-transparent pl-11 pr-28 py-2.5 text-sm outline-none"
                  style={{ color: '#1a2e1a', fontFamily: 'var(--font-body)' }}
                />
                <button
                  className="absolute right-2 px-4 py-1.5 rounded-xl text-xs font-semibold text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #2d6a4f, #40916c)' }}
                >
                  Search
                </button>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 ml-auto">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex flex-col items-center p-2 rounded-xl hover:bg-green-50 transition-colors group"
              >
                <User size={20} style={{ color: '#2d6a4f' }} />
                <span className="text-xs mt-0.5" style={{ color: '#6b7c6b', fontSize: '10px' }}>Account</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex flex-col items-center p-2 rounded-xl hover:bg-green-50 transition-colors relative"
              >
                <Heart size={20} style={{ color: '#2d6a4f' }} />
                <span className="text-xs mt-0.5" style={{ color: '#6b7c6b', fontSize: '10px' }}>Wishlist</span>
                <span
                  className="absolute top-1 right-1 w-4 h-4 rounded-full text-white flex items-center justify-center"
                  style={{ background: '#d4a017', fontSize: '9px', fontWeight: 700 }}
                >
                  3
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center p-2 rounded-xl hover:bg-green-50 transition-colors relative"
              >
                <ShoppingCart size={20} style={{ color: '#2d6a4f' }} />
                <span className="text-xs mt-0.5" style={{ color: '#6b7c6b', fontSize: '10px' }}>Cart</span>
                <span
                  className="absolute top-1 right-1 w-4 h-4 rounded-full text-white flex items-center justify-center"
                  style={{ background: '#2d6a4f', fontSize: '9px', fontWeight: 700 }}
                >
                  2
                </span>
              </motion.button>

              <button
                onClick={() => setMobileOpen(v => !v)}
                className="sm:hidden p-2 rounded-xl"
                style={{ color: '#2d6a4f' }}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {/* Nav Bar */}
          <nav className="hidden md:flex items-center gap-0 mt-1 overflow-x-auto">
            {NAV_ITEMS.map(item => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap transition-all hover:bg-green-50 group flex items-center gap-1"
                style={{ color: '#243324' }}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={onShopNow}
              className="ml-auto px-4 py-1.5 text-sm font-semibold rounded-lg whitespace-nowrap transition-all text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #2d6a4f, #40916c)' }}
            >
              🌾 Shop Now
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 sm:hidden"
            style={{ background: 'rgba(250, 247, 240, 0.98)', backdropFilter: 'blur(20px)', paddingTop: '80px' }}
          >
            <div className="p-4">
              <div className="relative mb-4">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6b7c6b' }} />
                <input
                  type="text"
                  placeholder="Search agri products..."
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none"
                  style={{ background: '#f0ebe0', border: '2px solid transparent', color: '#1a2e1a' }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map(item => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-4 py-3 rounded-xl text-sm font-medium text-center transition-all"
                    style={{ background: '#f0ebe0', color: '#1b4332' }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <button className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: '#f0ebe0', color: '#2d6a4f' }}>
                  <User size={16} className="inline mr-2" />Account
                </button>
                <button className="flex-1 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #2d6a4f, #40916c)' }}>
                  <ShoppingCart size={16} className="inline mr-2" />Cart (2)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
