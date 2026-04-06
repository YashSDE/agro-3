import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, SlidersHorizontal, X, ChevronDown, ChevronUp,
  Grid3X3, List, Star, ShoppingCart, Heart, ArrowLeft,
  Filter, Check, Leaf, TrendingUp, Zap, Package
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, BEST_SELLERS, GROWTH_PROMOTERS } from '../data/siteData';

// ─── Extended product pool for shop page ─────────────────────────────────────
const ALL_PRODUCTS = [
  ...PRODUCTS,
  ...BEST_SELLERS.map(p => ({ ...p, badge: 'Best Seller', badgeColor: '#d4a017' })),
  ...GROWTH_PROMOTERS.map(p => ({
    id: p.id + 100,
    name: p.name,
    brand: p.brand,
    image: p.image,
    price: p.price,
    mrp: p.mrp,
    badge: p.tag,
    badgeColor: '#2d6a4f',
    category: 'Growth Promoters',
    rating: 4.7,
    reviews: Math.floor(Math.random() * 1000) + 200,
  })),
  // Extra products
  { id: 20, name: 'Chlorpyrifos 20% EC', brand: 'Dhanuka', image: '/images/product-1.jpg', price: 320, mrp: 480, badge: 'Popular', badgeColor: '#6b4226', category: 'Crop Protection', rating: 4.6, reviews: 1120 },
  { id: 21, name: 'Maize Hybrid DKC 9144', brand: 'Dekalb', image: '/images/cat-seeds.jpg', price: 890, mrp: 1200, badge: 'Premium', badgeColor: '#2d6a4f', category: 'Seeds', rating: 4.8, reviews: 876 },
  { id: 22, name: 'Bio Stimulant Humic Acid', brand: 'IFFCO', image: '/images/cat-nutrition.jpg', price: 240, mrp: 340, badge: 'Organic', badgeColor: '#52b788', category: 'Organics', rating: 4.5, reviews: 543 },
  { id: 23, name: 'Hand Sprayer 16L', brand: 'Neptune', image: '/images/cat-equipment.jpg', price: 1200, mrp: 1800, badge: 'Top Rated', badgeColor: '#d4a017', category: 'Equipment', rating: 4.7, reviews: 2300 },
  { id: 24, name: 'Poultry Feed Supplement', brand: 'Godrej Agrovet', image: '/images/cat-animal.jpg', price: 560, mrp: 750, badge: 'New', badgeColor: '#a0522d', category: 'Animal Husbandry', rating: 4.6, reviews: 390 },
  { id: 25, name: 'Propiconazole 25% EC', brand: 'Syngenta', image: '/images/product-3.jpg', price: 490, mrp: 680, badge: 'Trusted', badgeColor: '#1b4332', category: 'Crop Protection', rating: 4.9, reviews: 1780 },
  { id: 26, name: 'Onion Seeds Agrifound', brand: 'NHRDF', image: '/images/product-2.jpg', price: 180, mrp: 260, badge: 'Value', badgeColor: '#40916c', category: 'Seeds', rating: 4.4, reviews: 670 },
  { id: 27, name: 'Drip Tape 16mm', brand: 'Netafim', image: '/images/cat-equipment.jpg', price: 2800, mrp: 3800, badge: 'Premium', badgeColor: '#6b4226', category: 'Equipment', rating: 4.8, reviews: 1200 },
  { id: 28, name: 'Trichoderma Bio Fungicide', brand: 'T-Stanes', image: '/images/cat-growth.jpg', price: 150, mrp: 220, badge: 'Bio', badgeColor: '#52b788', category: 'Organics', rating: 4.6, reviews: 890 },
];

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Best Discount' },
  { value: 'newest', label: 'Newest First' },
];

const PRICE_RANGES = [
  { label: 'Under ₹200', min: 0, max: 200 },
  { label: '₹200 – ₹500', min: 200, max: 500 },
  { label: '₹500 – ₹1000', min: 500, max: 1000 },
  { label: '₹1000 – ₹3000', min: 1000, max: 3000 },
  { label: 'Above ₹3000', min: 3000, max: Infinity },
];

const RATING_OPTIONS = [4, 3, 2, 1];

const BRANDS_FILTER = ['Bayer', 'Syngenta', 'BASF', 'IFFCO', 'PI Industries', 'Coromandel', 'Dhanuka', 'Godrej Agrovet', 'Mahyco', 'Netafim'];

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterAccordion({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid rgba(45,106,79,0.1)' }} className="py-4">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between text-sm font-semibold"
        style={{ color: '#1a2e1a' }}
      >
        {title}
        {open ? <ChevronUp size={15} style={{ color: '#40916c' }} /> : <ChevronDown size={15} style={{ color: '#40916c' }} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShopProductCard({ product, view, onProductClick }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const savings = product.mrp - product.price;
  const discountPct = Math.round((savings / product.mrp) * 100);

  const handleMouseMove = (e) => {
    if (view === 'list') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setTilt({ x, y });
  };

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (view === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl overflow-hidden flex gap-0 group"
        style={{ border: '1px solid rgba(45,106,79,0.08)' }}
        whileHover={{ boxShadow: '0 12px 40px rgba(45,106,79,0.12)', y: -2 }}
      >
        <div className="relative flex-shrink-0 cursor-pointer" onClick={onProductClick} style={{ width: 140, background: 'linear-gradient(135deg,#f0ebe0,#e8f5e9)' }}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" style={{ height: 130 }} loading="lazy" />
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ background: product.badgeColor || '#2d6a4f' }}>{product.badge}</span>
        </div>
        <div className="flex-1 p-4 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <div className="flex-1">
            <p className="text-xs font-semibold mb-0.5" style={{ color: '#40916c' }}>{product.brand}</p>
            <h3 className="text-sm font-bold mb-1 cursor-pointer hover:text-green-700 transition-colors" onClick={onProductClick} style={{ color: '#1a2e1a' }}>{product.name}</h3>
            <div className="flex items-center gap-1 mb-1">
              {[1,2,3,4,5].map(s => <Star key={s} size={10} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'} style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#d1d5db' }} />)}
              <span className="text-xs" style={{ color: '#6b7c6b' }}>({product.reviews?.toLocaleString()})</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(45,106,79,0.08)', color: '#2d6a4f' }}>{product.category}</span>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end gap-3">
            <div>
              <span className="text-base font-bold" style={{ color: '#1b4332' }}>₹{product.price}</span>
              <span className="text-xs line-through ml-2" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
              <span className="text-xs ml-1 font-semibold" style={{ color: '#40916c' }}>-{discountPct}%</span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setWishlisted(v => !v)} className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: '#f0ebe0' }}>
                <Heart size={13} fill={wishlisted ? '#d4a017' : 'none'} style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }} />
              </button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleAdd}
                className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold text-white"
                style={{ background: added ? 'linear-gradient(135deg,#40916c,#52b788)' : 'linear-gradient(135deg,#2d6a4f,#40916c)' }}
              >
                <ShoppingCart size={12} />
                {added ? 'Added!' : 'Add'}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.15s ease',
        transformStyle: 'preserve-3d',
      }}
      className="bg-white rounded-2xl overflow-hidden group cursor-pointer"
      whileHover={{ boxShadow: '0 20px 56px rgba(45,106,79,0.15)', y: -6 }}
      onClick={onProductClick}
    >
      {/* Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ background: product.badgeColor || '#2d6a4f' }}>{product.badge}</span>
      </div>
      <div className="absolute top-3 right-10 z-10">
        <span className="px-2 py-1 rounded-full text-xs font-bold" style={{ background: '#fde68a', color: '#6b4226' }}>-{discountPct}%</span>
      </div>
      <button onClick={() => setWishlisted(v => !v)} className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.9)' }}>
        <Heart size={13} fill={wishlisted ? '#d4a017' : 'none'} style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }} />
      </button>

      <div className="relative overflow-hidden" style={{ height: 170, background: 'linear-gradient(135deg,#f0ebe0,#e8f5e9)' }}>
        <motion.img src={product.image} alt={product.name} className="w-full h-full object-cover" whileHover={{ scale: 1.08 }} transition={{ duration: 0.4 }} loading="lazy" />
      </div>

      <div className="p-3.5">
        <p className="text-xs font-semibold mb-0.5" style={{ color: '#40916c' }}>{product.brand}</p>
        <h3 className="text-xs font-bold leading-tight mb-2" style={{ color: '#1a2e1a', minHeight: 32 }}>{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          {[1,2,3,4,5].map(s => <Star key={s} size={9} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'} style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#d1d5db' }} />)}
          <span className="text-xs" style={{ color: '#6b7c6b', fontSize: 10 }}>({product.reviews?.toLocaleString()})</span>
        </div>
        <div className="flex items-end gap-1.5 mb-3">
          <span className="text-sm font-bold" style={{ color: '#1b4332' }}>₹{product.price}</span>
          <span className="text-xs line-through" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleAdd}
          className="w-full py-2 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
          style={{ background: added ? 'linear-gradient(135deg,#40916c,#52b788)' : 'linear-gradient(135deg,#2d6a4f,#40916c)' }}
        >
          <ShoppingCart size={12} />
          {added ? '✓ Added' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main ShopPage ────────────────────────────────────────────────────────────

export default function ShopPage({ onBack, initialCategory, onProductClick }) {
  const [search, setSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory.name] : []
  );
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance');
  const [view, setView] = useState('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  // Reset page on filter change
  useEffect(() => { setPage(1); }, [search, selectedCategories, selectedBrands, selectedPriceRange, minRating, sortBy]);

  const toggleCategory = (name) => {
    setSelectedCategories(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  };

  const toggleBrand = (name) => {
    setSelectedBrands(prev =>
      prev.includes(name) ? prev.filter(b => b !== name) : [...prev, name]
    );
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedPriceRange(null);
    setMinRating(0);
    setSearch('');
  };

  const activeFilterCount = selectedCategories.length + selectedBrands.length + (selectedPriceRange ? 1 : 0) + (minRating > 0 ? 1 : 0);

  const filteredProducts = useMemo(() => {
    let result = [...ALL_PRODUCTS];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    if (selectedBrands.length > 0) {
      result = result.filter(p => selectedBrands.some(b => p.brand.includes(b)));
    }

    if (selectedPriceRange) {
      result = result.filter(p => p.price >= selectedPriceRange.min && p.price <= selectedPriceRange.max);
    }

    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    switch (sortBy) {
      case 'price_asc': result.sort((a, b) => a.price - b.price); break;
      case 'price_desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp); break;
      default: break;
    }

    return result;
  }, [search, selectedCategories, selectedBrands, selectedPriceRange, minRating, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / PER_PAGE);
  const pagedProducts = filteredProducts.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  // ─── Sidebar ───
  const Sidebar = () => (
    <div className="flex flex-col gap-0">
      {/* Categories */}
      <FilterAccordion title="Categories" defaultOpen>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map(cat => (
            <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => toggleCategory(cat.name)}
                className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition-all"
                style={{
                  background: selectedCategories.includes(cat.name) ? cat.color : 'transparent',
                  border: `1.5px solid ${selectedCategories.includes(cat.name) ? cat.color : '#d1d5db'}`,
                }}
              >
                {selectedCategories.includes(cat.name) && <Check size={10} color="white" />}
              </div>
              <span
                className="text-xs transition-colors group-hover:text-green-700"
                style={{ color: selectedCategories.includes(cat.name) ? '#1b4332' : '#4b5563', fontWeight: selectedCategories.includes(cat.name) ? 600 : 400 }}
              >
                {cat.name}
              </span>
              <span className="ml-auto text-xs" style={{ color: '#9ca3af' }}>{cat.count.split('+')[0]}+</span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Price Range */}
      <FilterAccordion title="Price Range" defaultOpen>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map(range => (
            <label key={range.label} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => setSelectedPriceRange(selectedPriceRange?.label === range.label ? null : range)}
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                style={{
                  background: selectedPriceRange?.label === range.label ? '#2d6a4f' : 'transparent',
                  border: `1.5px solid ${selectedPriceRange?.label === range.label ? '#2d6a4f' : '#d1d5db'}`,
                }}
              >
                {selectedPriceRange?.label === range.label && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <span className="text-xs group-hover:text-green-700" style={{ color: '#4b5563' }}>{range.label}</span>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Rating */}
      <FilterAccordion title="Minimum Rating" defaultOpen={false}>
        <div className="flex flex-col gap-2">
          {RATING_OPTIONS.map(r => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setMinRating(minRating === r ? 0 : r)}>
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: minRating === r ? '#d4a017' : 'transparent',
                  border: `1.5px solid ${minRating === r ? '#d4a017' : '#d1d5db'}`,
                }}
              >
                {minRating === r && <div className="w-2 h-2 rounded-full bg-white" />}
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => <Star key={s} size={11} fill={s <= r ? '#d4a017' : 'none'} style={{ color: s <= r ? '#d4a017' : '#d1d5db' }} />)}
                <span className="text-xs ml-1" style={{ color: '#4b5563' }}>& above</span>
              </div>
            </label>
          ))}
        </div>
      </FilterAccordion>

      {/* Brands */}
      <FilterAccordion title="Brands" defaultOpen={false}>
        <div className="flex flex-col gap-2">
          {BRANDS_FILTER.map(brand => (
            <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => toggleBrand(brand)}
                className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                style={{
                  background: selectedBrands.includes(brand) ? '#2d6a4f' : 'transparent',
                  border: `1.5px solid ${selectedBrands.includes(brand) ? '#2d6a4f' : '#d1d5db'}`,
                }}
              >
                {selectedBrands.includes(brand) && <Check size={10} color="white" />}
              </div>
              <span className="text-xs group-hover:text-green-700" style={{ color: selectedBrands.includes(brand) ? '#1b4332' : '#4b5563', fontWeight: selectedBrands.includes(brand) ? 600 : 400 }}>{brand}</span>
            </label>
          ))}
        </div>
      </FilterAccordion>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: '#faf7f0' }}>
      {/* Page Header */}
      <div
        className="sticky top-0 z-40 px-4 sm:px-6 py-3"
        style={{
          background: 'rgba(250,247,240,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(45,106,79,0.1)',
          boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          {/* Back button */}
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.06, x: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold flex-shrink-0"
            style={{ background: 'rgba(45,106,79,0.08)', color: '#2d6a4f' }}
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Home</span>
          </motion.button>

          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/images/logo.png" alt="AgroVedika" className="w-8 h-8 object-contain" />
            <span className="font-display font-bold hidden sm:block" style={{ color: '#1b4332', fontSize: '1.1rem' }}>AgroVedika</span>
          </div>

          {/* Search */}
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#6b7c6b' }} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products, brands, categories..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
              style={{ background: '#f0ebe0', border: '2px solid transparent', color: '#1a2e1a', fontFamily: 'var(--font-body)' }}
              onFocus={e => (e.target.style.borderColor = '#40916c')}
              onBlur={e => (e.target.style.borderColor = 'transparent')}
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X size={14} style={{ color: '#6b7c6b' }} />
              </button>
            )}
          </div>

          {/* Cart icon */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="relative">
              <ShoppingCart size={22} style={{ color: '#2d6a4f' }} />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white flex items-center justify-center" style={{ background: '#2d6a4f', fontSize: '9px', fontWeight: 700 }}>2</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb + Title */}
        <div className="mb-5">
          <div className="flex items-center gap-2 text-xs mb-2" style={{ color: '#6b7c6b' }}>
            <button onClick={onBack} className="hover:text-green-700 transition-colors">Home</button>
            <span>/</span>
            <span style={{ color: '#2d6a4f', fontWeight: 600 }}>
              {initialCategory ? initialCategory.name : 'All Products'}
            </span>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="font-display font-bold" style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', color: '#1a2e1a' }}>
                {initialCategory ? initialCategory.name : 'Shop All Products'}
              </h1>
              <p className="text-sm" style={{ color: '#6b7c6b' }}>
                {filteredProducts.length} products found
                {selectedCategories.length > 0 && ` in ${selectedCategories.join(', ')}`}
              </p>
            </div>

            {/* Quick category chips */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.slice(0, 6).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.name)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                  style={{
                    background: selectedCategories.includes(cat.name) ? cat.color : 'rgba(45,106,79,0.08)',
                    color: selectedCategories.includes(cat.name) ? 'white' : '#2d6a4f',
                    border: `1px solid ${selectedCategories.includes(cat.name) ? cat.color : 'rgba(45,106,79,0.15)'}`,
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active filters */}
        {activeFilterCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2 mb-4 p-3 rounded-xl"
            style={{ background: 'rgba(45,106,79,0.06)', border: '1px solid rgba(45,106,79,0.12)' }}
          >
            <span className="text-xs font-semibold" style={{ color: '#2d6a4f' }}>Active Filters:</span>
            {selectedCategories.map(c => (
              <span key={c} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: '#2d6a4f', color: 'white' }}>
                {c} <button onClick={() => toggleCategory(c)}><X size={10} /></button>
              </span>
            ))}
            {selectedBrands.map(b => (
              <span key={b} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: '#40916c', color: 'white' }}>
                {b} <button onClick={() => toggleBrand(b)}><X size={10} /></button>
              </span>
            ))}
            {selectedPriceRange && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: '#d4a017', color: 'white' }}>
                {selectedPriceRange.label} <button onClick={() => setSelectedPriceRange(null)}><X size={10} /></button>
              </span>
            )}
            {minRating > 0 && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: '#6b4226', color: 'white' }}>
                {minRating}★ & above <button onClick={() => setMinRating(0)}><X size={10} /></button>
              </span>
            )}
            <button onClick={clearAll} className="ml-auto text-xs font-semibold" style={{ color: '#6b4226' }}>Clear All</button>
          </motion.div>
        )}

        {/* Main layout */}
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block flex-shrink-0" style={{ width: 240 }}>
            <div
              className="sticky top-20 rounded-2xl p-5"
              style={{ background: 'white', border: '1px solid rgba(45,106,79,0.1)', maxHeight: 'calc(100vh - 100px)', overflowY: 'auto' }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-sm" style={{ color: '#1a2e1a' }}>Filters</h3>
                {activeFilterCount > 0 && (
                  <button onClick={clearAll} className="text-xs font-semibold" style={{ color: '#d4a017' }}>Clear ({activeFilterCount})</button>
                )}
              </div>
              <Sidebar />
            </div>
          </aside>

          {/* Product area */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
              <div className="flex items-center gap-2">
                {/* Mobile filter button */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
                  style={{ background: 'white', border: '1px solid rgba(45,106,79,0.15)', color: '#2d6a4f' }}
                >
                  <Filter size={15} />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 rounded-full text-white flex items-center justify-center" style={{ background: '#2d6a4f', fontSize: '10px' }}>{activeFilterCount}</span>
                  )}
                </motion.button>

                <span className="text-xs" style={{ color: '#6b7c6b' }}>{filteredProducts.length} results</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="appearance-none pl-3 pr-8 py-2 rounded-xl text-xs font-semibold outline-none cursor-pointer"
                    style={{ background: 'white', border: '1px solid rgba(45,106,79,0.15)', color: '#1a2e1a', fontFamily: 'var(--font-body)' }}
                  >
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#6b7c6b' }} />
                </div>

                {/* View toggle */}
                <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(45,106,79,0.15)' }}>
                  <button
                    onClick={() => setView('grid')}
                    className="p-2 transition-all"
                    style={{ background: view === 'grid' ? '#2d6a4f' : 'white' }}
                  >
                    <Grid3X3 size={15} style={{ color: view === 'grid' ? 'white' : '#6b7c6b' }} />
                  </button>
                  <button
                    onClick={() => setView('list')}
                    className="p-2 transition-all"
                    style={{ background: view === 'list' ? '#2d6a4f' : 'white' }}
                  >
                    <List size={15} style={{ color: view === 'list' ? 'white' : '#6b7c6b' }} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <AnimatePresence mode="wait">
              {pagedProducts.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div className="text-6xl mb-4">🌱</div>
                  <h3 className="font-display font-bold text-lg mb-2" style={{ color: '#1a2e1a' }}>No products found</h3>
                  <p className="text-sm mb-4" style={{ color: '#6b7c6b' }}>Try adjusting your filters or search query.</p>
                  <button onClick={clearAll} className="px-6 py-2.5 rounded-xl text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#2d6a4f,#40916c)' }}>Clear Filters</button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${view}-${page}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className={view === 'grid'
                    ? 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4'
                    : 'flex flex-col gap-3'
                  }
                >
                  {pagedProducts.map((product, i) => (
                    <ShopProductCard key={`${product.id}-${i}`} product={product} view={view} onProductClick={onProductClick} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
                  style={{ background: 'white', border: '1px solid rgba(45,106,79,0.15)', color: '#2d6a4f' }}
                >
                  ← Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className="w-9 h-9 rounded-xl text-sm font-bold transition-all"
                    style={{
                      background: p === page ? '#2d6a4f' : 'white',
                      color: p === page ? 'white' : '#2d6a4f',
                      border: `1px solid ${p === page ? '#2d6a4f' : 'rgba(45,106,79,0.15)'}`,
                    }}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
                  style={{ background: 'white', border: '1px solid rgba(45,106,79,0.15)', color: '#2d6a4f' }}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-50"
              style={{ background: 'rgba(0,0,0,0.5)' }}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 overflow-y-auto p-5"
              style={{ width: 280, background: 'white' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold" style={{ color: '#1a2e1a' }}>Filters</h3>
                <button onClick={() => setSidebarOpen(false)}><X size={20} style={{ color: '#6b7c6b' }} /></button>
              </div>
              <Sidebar />
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => setSidebarOpen(false)}
                className="w-full mt-6 py-3 rounded-xl text-sm font-bold text-white"
                style={{ background: 'linear-gradient(135deg,#2d6a4f,#40916c)' }}
              >
                Apply Filters ({filteredProducts.length} results)
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
