import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ShoppingCart, Heart, Star, Shield, Truck, RotateCcw,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Share2, ZoomIn,
  Check, Plus, Minus, Leaf, Award, AlertCircle, Info, MessageCircle,
  ThumbsUp, Package, Zap, Clock
} from 'lucide-react';

// ─── Rich product data ────────────────────────────────────────────────────────
const PRODUCT_DETAIL = {
  id: 1,
  name: 'AgroShield Pro Fungicide 250ml',
  brand: 'BayerCrop',
  sku: 'BAY-ASP-250',
  category: 'Crop Protection',
  subcategory: 'Fungicides',
  badge: 'Best Seller',
  badgeColor: '#2d6a4f',
  rating: 4.8,
  reviews: 2341,
  price: 849,
  mrp: 1200,
  stock: 48,
  images: [
    '/images/pdp-product-6.jpg',
    '/images/pdp-product-1.jpg',
    '/images/pdp-product-4.jpg',
    '/images/pdp-product-5.jpg',
    '/images/cat-protection.jpg',
  ],
  sizes: ['100ml', '250ml', '500ml', '1 Litre'],
  activeSize: '250ml',
  shortDesc: 'Broad-spectrum systemic fungicide for effective control of fungal diseases in vegetables, fruits, and field crops.',
  highlights: [
    'Controls 40+ fungal diseases including powdery mildew, downy mildew & blights',
    'Systemic action — absorbed & translocated within 2 hours of application',
    'Rain-fast within 1 hour of application',
    'Safe for beneficial insects when used as directed',
    'Compatible with most common pesticides & fertilizers',
  ],
  composition: 'Tebuconazole 25.9% EC (Emulsifiable Concentrate)',
  dosage: '1–1.5 ml per litre of water. Spray 200–400 litres/acre depending on crop canopy.',
  crops: ['Tomato', 'Chilli', 'Grapes', 'Mango', 'Wheat', 'Rice', 'Cotton', 'Onion'],
  diseases: ['Powdery Mildew', 'Downy Mildew', 'Early Blight', 'Late Blight', 'Leaf Spot', 'Anthracnose'],
  certifications: ['CIB Registered', 'BIS Compliant', 'ISO 9001:2015'],
  manufacturer: 'Bayer CropScience Limited, India',
  countryOfOrigin: 'India',
  expiryInfo: '2 years from date of manufacture',
  storageInfo: 'Store in a cool, dry place away from direct sunlight. Keep out of reach of children.',
  safetyInfo: 'Wear protective gloves and mask during application. Wash hands thoroughly after use.',
  tags: ['Fungicide', 'Systemic', 'Broad Spectrum', 'Vegetable', 'Fruit Crops'],
};

const REVIEWS = [
  { id: 1, name: 'Ramesh Patil', location: 'Nashik, Maharashtra', rating: 5, date: 'Mar 15, 2025', title: 'Excellent results on grapes', body: 'Used this on my grape vineyard and saw visible results within 4 days. Powdery mildew completely under control. Will definitely buy again.', helpful: 142, verified: true, image: null },
  { id: 2, name: 'Suresh Kumar', location: 'Guntur, Andhra Pradesh', rating: 5, date: 'Mar 8, 2025', title: 'Best fungicide for chilli', body: 'My chilli crop was badly affected by leaf spot. After 2 sprays with this product, the disease was completely controlled. Very happy with the result.', helpful: 98, verified: true, image: null },
  { id: 3, name: 'Priya Devi', location: 'Coimbatore, Tamil Nadu', rating: 4, date: 'Feb 22, 2025', title: 'Good product, fast delivery', body: 'Product quality is good. Effective against powdery mildew on tomato. Delivery was also quick. Only thing is the price is a bit high compared to local market.', helpful: 67, verified: true, image: null },
  { id: 4, name: 'Mohan Lal', location: 'Ludhiana, Punjab', rating: 5, date: 'Feb 14, 2025', title: 'Rain-fast property is real', body: 'Applied in the morning and it rained in the afternoon. Still worked perfectly. The rain-fast claim is genuine. Highly recommend for wheat crop.', helpful: 89, verified: true, image: null },
];

const RELATED_PRODUCTS = [
  { id: 2, name: 'Mancozeb 75% WP', brand: 'Indofil', image: '/images/pdp-product-1.jpg', price: 420, mrp: 580, rating: 4.6, badge: 'Popular' },
  { id: 3, name: 'Propiconazole 25% EC', brand: 'Syngenta', image: '/images/product-1.jpg', price: 490, mrp: 680, rating: 4.9, badge: 'Top Rated' },
  { id: 4, name: 'Carbendazim 50% WP', brand: 'BASF', image: '/images/cat-protection.jpg', price: 310, mrp: 440, rating: 4.5, badge: 'Value Pick' },
  { id: 5, name: 'Azoxystrobin 23% SC', brand: 'Syngenta', image: '/images/pdp-product-4.jpg', price: 760, mrp: 1050, rating: 4.7, badge: 'Premium' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function RatingBar({ label, value, max = 5, count }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs w-8 text-right" style={{ color: '#6b7c6b' }}>{label}★</span>
      <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: '#f0ebe0' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${(value / max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #d4a017, #f4c542)' }}
        />
      </div>
      <span className="text-xs w-8" style={{ color: '#6b7c6b' }}>{count}</span>
    </div>
  );
}

function AccordionItem({ title, children, icon: Icon, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid rgba(45,106,79,0.1)' }}>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 py-4 text-left"
      >
        {Icon && <Icon size={16} style={{ color: '#2d6a4f', flexShrink: 0 }} />}
        <span className="flex-1 text-sm font-semibold" style={{ color: '#1a2e1a' }}>{title}</span>
        {open ? <ChevronUp size={16} style={{ color: '#40916c' }} /> : <ChevronDown size={16} style={{ color: '#40916c' }} />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-sm leading-relaxed" style={{ color: '#4b5563' }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RelatedCard({ product }) {
  const [added, setAdded] = useState(false);
  const disc = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 16px 48px rgba(45,106,79,0.14)' }}
      className="bg-white rounded-2xl overflow-hidden cursor-pointer flex-shrink-0"
      style={{ width: 180, border: '1px solid rgba(45,106,79,0.08)' }}
    >
      <div className="relative" style={{ height: 140, background: '#f0ebe0' }}>
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold text-white"
          style={{ background: '#2d6a4f', fontSize: 10 }}>{product.badge}</span>
        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold"
          style={{ background: '#fde68a', color: '#6b4226', fontSize: 10 }}>-{disc}%</span>
      </div>
      <div className="p-3">
        <p className="text-xs font-semibold mb-0.5" style={{ color: '#40916c' }}>{product.brand}</p>
        <p className="text-xs font-bold leading-tight mb-2" style={{ color: '#1a2e1a', minHeight: 30 }}>{product.name}</p>
        <div className="flex items-center gap-1 mb-2">
          {[1,2,3,4,5].map(s => (
            <Star key={s} size={9} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
              style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#e5e7eb' }} />
          ))}
        </div>
        <div className="flex items-end gap-1.5 mb-2">
          <span className="text-sm font-black" style={{ color: '#1b4332' }}>₹{product.price}</span>
          <span className="text-xs line-through" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => { setAdded(true); setTimeout(() => setAdded(false), 1500); }}
          className="w-full py-1.5 rounded-xl text-xs font-bold text-white"
          style={{ background: added ? 'linear-gradient(135deg,#40916c,#52b788)' : 'linear-gradient(135deg,#2d6a4f,#40916c)' }}
        >
          {added ? '✓ Added' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main PDP ─────────────────────────────────────────────────────────────────
export default function ProductDetailPage({ onBack, onShopNow }) {
  const product = PRODUCT_DETAIL;
  const [activeImg, setActiveImg]     = useState(0);
  const [activeSize, setActiveSize]   = useState(product.activeSize);
  const [qty, setQty]                 = useState(1);
  const [wishlisted, setWishlisted]   = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [zoomPos, setZoomPos]         = useState(null);
  const [activeTab, setActiveTab]     = useState('details');
  const imgRef = useRef(null);

  const savings     = product.mrp - product.price;
  const discountPct = Math.round((savings / product.mrp) * 100);
  const ratingDist  = [
    { label: 5, value: 4.2, count: 1680 },
    { label: 4, value: 3.1, count: 420 },
    { label: 3, value: 1.4, count: 140 },
    { label: 2, value: 0.6, count: 68 },
    { label: 1, value: 0.3, count: 33 },
  ];

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2200);
  };

  const handleImgMouseMove = (e) => {
    const rect = imgRef.current?.getBoundingClientRect();
    if (!rect) return;
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const TABS = ['details', 'usage', 'reviews', 'faqs'];

  return (
    <div className="min-h-screen" style={{ background: '#faf7f0' }}>

      {/* ── Sticky top bar ── */}
      <div className="sticky top-0 z-40 px-4 sm:px-6 py-3"
        style={{ background: 'rgba(250,247,240,0.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(45,106,79,0.1)', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.06, x: -2 }} whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold flex-shrink-0"
            style={{ background: 'rgba(45,106,79,0.08)', color: '#2d6a4f' }}
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back</span>
          </motion.button>
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/images/logo.png" alt="AgroVedika" className="w-8 h-8 object-contain" />
            <span className="font-display font-bold hidden sm:block" style={{ color: '#1b4332', fontSize: '1.1rem' }}>AgroVedika</span>
          </div>
          <div className="flex-1 text-sm font-medium truncate hidden sm:block" style={{ color: '#6b7c6b' }}>
            {product.category} / {product.subcategory} / <span style={{ color: '#1a2e1a' }}>{product.name}</span>
          </div>
          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <button className="relative p-2">
              <ShoppingCart size={22} style={{ color: '#2d6a4f' }} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center"
                style={{ background: '#2d6a4f', fontSize: 9, fontWeight: 700 }}>2</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

        {/* ── Breadcrumb ── */}
        <div className="flex items-center gap-1.5 text-xs mb-6 flex-wrap" style={{ color: '#6b7c6b' }}>
          <button onClick={onBack} className="hover:text-green-700">Home</button>
          <ChevronRight size={12} />
          <button onClick={onShopNow} className="hover:text-green-700">{product.category}</button>
          <ChevronRight size={12} />
          <span style={{ color: '#2d6a4f', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* ── Main product grid ── */}
        <div className="grid lg:grid-cols-2 gap-10 mb-16">

          {/* ── LEFT: Image gallery ── */}
          <div className="flex flex-col gap-4">
            {/* Main image with zoom */}
            <div
              ref={imgRef}
              className="relative overflow-hidden rounded-3xl cursor-zoom-in group"
              style={{ aspectRatio: '1/1', background: 'linear-gradient(135deg,#f0ebe0,#e8f5e9)', boxShadow: '0 8px 40px rgba(45,106,79,0.12)' }}
              onMouseMove={handleImgMouseMove}
              onMouseLeave={() => setZoomPos(null)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={zoomPos ? {
                    transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                    transform: 'scale(1.8)',
                    transition: 'transform 0.1s ease',
                  } : {}}
                />
              </AnimatePresence>

              {/* Badges overlay */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: product.badgeColor }}>{product.badge}</span>
                <span className="px-3 py-1 rounded-full text-xs font-black"
                  style={{ background: '#fde68a', color: '#6b4226' }}>-{discountPct}% OFF</span>
              </div>

              {/* Zoom hint */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs"
                style={{ background: 'rgba(26,46,26,0.75)', color: '#95d5b2', backdropFilter: 'blur(8px)' }}>
                <ZoomIn size={12} /> Hover to zoom
              </div>

              {/* Nav arrows */}
              <button onClick={() => setActiveImg(i => (i - 1 + product.images.length) % product.images.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)' }}>
                <ChevronLeft size={18} style={{ color: '#2d6a4f' }} />
              </button>
              <button onClick={() => setActiveImg(i => (i + 1) % product.images.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)' }}>
                <ChevronRight size={18} style={{ color: '#2d6a4f' }} />
              </button>
            </div>

            {/* Thumbnail strip */}
            <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {product.images.map((img, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex-shrink-0 rounded-2xl overflow-hidden transition-all"
                  style={{
                    width: 76, height: 76,
                    border: `2.5px solid ${i === activeImg ? '#2d6a4f' : 'transparent'}`,
                    boxShadow: i === activeImg ? '0 0 0 2px rgba(45,106,79,0.25)' : '0 2px 8px rgba(0,0,0,0.08)',
                    background: '#f0ebe0',
                  }}
                >
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
                </motion.button>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mt-1">
              {product.certifications.map(cert => (
                <div key={cert} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                  style={{ background: 'rgba(45,106,79,0.08)', border: '1px solid rgba(45,106,79,0.15)', color: '#2d6a4f' }}>
                  <Award size={11} /> {cert}
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Product info ── */}
          <div className="flex flex-col gap-5">

            {/* Brand + category */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold px-3 py-1 rounded-full"
                style={{ background: 'rgba(45,106,79,0.1)', color: '#2d6a4f' }}>{product.brand}</span>
              <span className="text-xs" style={{ color: '#6b7c6b' }}>{product.category} › {product.subcategory}</span>
              <span className="ml-auto text-xs font-mono" style={{ color: '#9ca3af' }}>SKU: {product.sku}</span>
            </div>

            {/* Name */}
            <h1 className="font-display font-bold leading-tight" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)', color: '#1a2e1a' }}>
              {product.name}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
                    style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#e5e7eb' }} />
                ))}
              </div>
              <span className="font-bold text-sm" style={{ color: '#1a2e1a' }}>{product.rating}</span>
              <span className="text-sm" style={{ color: '#6b7c6b' }}>({product.reviews.toLocaleString()} reviews)</span>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#d1fae5', color: '#065f46' }}>Verified Purchases</span>
            </div>

            {/* Price block */}
            <div className="p-4 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(45,106,79,0.1)', boxShadow: '0 2px 12px rgba(45,106,79,0.06)' }}>
              <div className="flex items-end gap-3 mb-2">
                <span className="font-display font-black" style={{ fontSize: 'clamp(1.8rem,4vw,2.4rem)', color: '#1b4332' }}>₹{product.price}</span>
                <span className="text-lg line-through mb-1" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
                <span className="mb-1 px-3 py-1 rounded-full text-sm font-black" style={{ background: '#d1fae5', color: '#065f46' }}>
                  {discountPct}% OFF
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={14} style={{ color: '#d4a017' }} />
                <span className="text-sm font-semibold" style={{ color: '#d4a017' }}>You save ₹{savings} on this order</span>
              </div>
              <p className="text-xs mt-1" style={{ color: '#6b7c6b' }}>Inclusive of all taxes. Free delivery on orders above ₹499.</p>
            </div>

            {/* Size selector */}
            <div>
              <p className="text-sm font-semibold mb-2.5" style={{ color: '#1a2e1a' }}>
                Pack Size: <span style={{ color: '#2d6a4f' }}>{activeSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <motion.button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                    style={{
                      background: size === activeSize ? '#2d6a4f' : 'white',
                      color: size === activeSize ? 'white' : '#1a2e1a',
                      border: `2px solid ${size === activeSize ? '#2d6a4f' : 'rgba(45,106,79,0.2)'}`,
                      boxShadow: size === activeSize ? '0 4px 16px rgba(45,106,79,0.25)' : 'none',
                    }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex gap-3 flex-wrap">
              {/* Qty selector */}
              <div className="flex items-center rounded-2xl overflow-hidden" style={{ border: '2px solid rgba(45,106,79,0.2)' }}>
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center hover:bg-green-50 transition-colors"
                  style={{ color: '#2d6a4f' }}
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold text-base" style={{ color: '#1a2e1a' }}>{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-11 h-11 flex items-center justify-center hover:bg-green-50 transition-colors"
                  style={{ color: '#2d6a4f' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Add to cart */}
              <motion.button
                onClick={handleAddToCart}
                whileHover={{ scale: 1.02, boxShadow: '0 12px 40px rgba(45,106,79,0.35)' }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-3 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2"
                style={{
                  background: addedToCart
                    ? 'linear-gradient(135deg,#40916c,#52b788)'
                    : 'linear-gradient(135deg,#2d6a4f,#40916c)',
                  minWidth: 160,
                  boxShadow: '0 6px 24px rgba(45,106,79,0.3)',
                }}
              >
                {addedToCart ? <><Check size={16} /> Added to Cart!</> : <><ShoppingCart size={16} /> Add to Cart</>}
              </motion.button>

              {/* Wishlist */}
              <motion.button
                onClick={() => setWishlisted(v => !v)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all"
                style={{
                  background: wishlisted ? '#fef3c7' : 'white',
                  border: `2px solid ${wishlisted ? '#d4a017' : 'rgba(45,106,79,0.2)'}`,
                }}
              >
                <Heart size={18} fill={wishlisted ? '#d4a017' : 'none'} style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }} />
              </motion.button>

              {/* Share */}
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: 'white', border: '2px solid rgba(45,106,79,0.2)' }}
              >
                <Share2 size={16} style={{ color: '#6b7c6b' }} />
              </motion.button>
            </div>

            {/* Buy now */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-2xl text-sm font-bold transition-all"
              style={{ background: '#fde68a', color: '#6b4226', border: '2px solid #d4a017' }}
            >
              ⚡ Buy Now — Get it in 24–48 hrs
            </motion.button>

            {/* Stock indicator */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: product.stock > 20 ? '#40916c' : '#d4a017' }} />
              <span className="text-xs font-semibold" style={{ color: product.stock > 20 ? '#2d6a4f' : '#d4a017' }}>
                {product.stock > 20 ? `In Stock (${product.stock} units available)` : `Only ${product.stock} left — order soon!`}
              </span>
            </div>

            {/* Delivery / trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, title: 'Fast Delivery', sub: 'Within 24–72 hrs' },
                { icon: Shield, title: '100% Genuine', sub: 'Manufacturer seal' },
                { icon: RotateCcw, title: 'Easy Returns', sub: '7-day policy' },
              ].map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex flex-col items-center text-center p-3 rounded-2xl gap-1.5"
                  style={{ background: 'rgba(45,106,79,0.06)', border: '1px solid rgba(45,106,79,0.1)' }}>
                  <Icon size={18} style={{ color: '#2d6a4f' }} />
                  <p className="text-xs font-bold" style={{ color: '#1b4332' }}>{title}</p>
                  <p className="text-xs" style={{ color: '#6b7c6b' }}>{sub}</p>
                </div>
              ))}
            </div>

            {/* Short description */}
            <p className="text-sm leading-relaxed" style={{ color: '#4b5563' }}>{product.shortDesc}</p>

            {/* Highlights */}
            <div className="flex flex-col gap-2">
              {product.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <Check size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#40916c' }} />
                  <span className="text-sm" style={{ color: '#4b5563' }}>{h}</span>
                </div>
              ))}
            </div>

            {/* Crops it works on */}
            <div>
              <p className="text-xs font-semibold mb-2" style={{ color: '#1a2e1a' }}>Works on Crops:</p>
              <div className="flex flex-wrap gap-1.5">
                {product.crops.map(crop => (
                  <span key={crop} className="px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ background: 'rgba(82,183,136,0.12)', color: '#1b4332', border: '1px solid rgba(82,183,136,0.25)' }}>
                    🌿 {crop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Tab section ── */}
        <div className="mb-12">
          {/* Tab headers */}
          <div className="flex gap-1 mb-8 overflow-x-auto pb-1" style={{ borderBottom: '2px solid rgba(45,106,79,0.1)' }}>
            {[
              { id: 'details', label: 'Product Details' },
              { id: 'usage',   label: 'How to Use' },
              { id: 'reviews', label: `Reviews (${product.reviews.toLocaleString()})` },
              { id: 'faqs',    label: 'FAQs' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-shrink-0 px-5 py-3 text-sm font-semibold relative transition-colors"
                style={{ color: activeTab === tab.id ? '#2d6a4f' : '#6b7c6b' }}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: '#2d6a4f' }} />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Details tab */}
            {activeTab === 'details' && (
              <motion.div key="details" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 gap-8">
                <div>
                  <AccordionItem title="Composition & Formulation" icon={Leaf} defaultOpen>
                    <p className="mb-2"><strong>Active Ingredient:</strong> {product.composition}</p>
                    <p><strong>Form:</strong> Emulsifiable Concentrate (EC) — mixes easily with water</p>
                  </AccordionItem>
                  <AccordionItem title="Target Diseases" icon={AlertCircle} defaultOpen>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {product.diseases.map(d => (
                        <span key={d} className="px-2.5 py-1 rounded-full text-xs" style={{ background: 'rgba(107,66,38,0.08)', color: '#6b4226', border: '1px solid rgba(107,66,38,0.15)' }}>
                          {d}
                        </span>
                      ))}
                    </div>
                  </AccordionItem>
                  <AccordionItem title="Storage & Shelf Life" icon={Package}>
                    <p className="mb-1"><strong>Shelf Life:</strong> {product.expiryInfo}</p>
                    <p>{product.storageInfo}</p>
                  </AccordionItem>
                  <AccordionItem title="Safety Information" icon={Shield}>
                    <p>{product.safetyInfo}</p>
                  </AccordionItem>
                </div>
                <div>
                  <AccordionItem title="Product Specifications" icon={Info} defaultOpen>
                    <table className="w-full text-xs">
                      <tbody>
                        {[
                          ['Brand', product.brand],
                          ['Manufacturer', product.manufacturer],
                          ['Country of Origin', product.countryOfOrigin],
                          ['SKU', product.sku],
                          ['Category', `${product.category} › ${product.subcategory}`],
                          ['Formulation', 'Emulsifiable Concentrate (EC)'],
                          ['Pack Sizes', product.sizes.join(', ')],
                        ].map(([k, v]) => (
                          <tr key={k} style={{ borderBottom: '1px solid rgba(45,106,79,0.07)' }}>
                            <td className="py-2 pr-4 font-semibold" style={{ color: '#6b7c6b', width: '40%' }}>{k}</td>
                            <td className="py-2" style={{ color: '#1a2e1a' }}>{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </AccordionItem>
                  <AccordionItem title="Tags & Keywords" icon={Info}>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {product.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 rounded-full text-xs" style={{ background: 'rgba(45,106,79,0.08)', color: '#2d6a4f' }}>#{tag}</span>
                      ))}
                    </div>
                  </AccordionItem>
                </div>
              </motion.div>
            )}

            {/* Usage tab */}
            {activeTab === 'usage' && (
              <motion.div key="usage" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="max-w-2xl">
                <div className="flex flex-col gap-5">
                  {[
                    { step: 1, title: 'Prepare the Spray Solution', desc: `Mix ${product.dosage}. Always add the product to water, not water to product. Stir well.`, icon: '💧' },
                    { step: 2, title: 'Check Weather Conditions', desc: 'Apply when there is no rain forecast for at least 1 hour. Avoid spraying in strong winds or extreme heat.', icon: '☁️' },
                    { step: 3, title: 'Wear Protective Equipment', desc: 'Put on gloves, mask, and eye protection before handling. Wear full-sleeve clothes during application.', icon: '🧤' },
                    { step: 4, title: 'Apply Evenly on Crop', desc: 'Spray uniformly on both upper and lower leaf surfaces. Ensure complete coverage for best results.', icon: '🌿' },
                    { step: 5, title: 'Clean Equipment After Use', desc: 'Wash sprayer with clean water 2–3 times. Dispose of empty container safely as per local regulations.', icon: '🧹' },
                  ].map(({ step, title, desc, icon }) => (
                    <div key={step} className="flex gap-4 p-4 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(45,106,79,0.08)' }}>
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg flex-shrink-0"
                        style={{ background: 'rgba(45,106,79,0.08)' }}>{icon}</div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-black px-2 py-0.5 rounded-full text-white" style={{ background: '#2d6a4f' }}>Step {step}</span>
                          <p className="text-sm font-bold" style={{ color: '#1a2e1a' }}>{title}</p>
                        </div>
                        <p className="text-sm" style={{ color: '#4b5563' }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Reviews tab */}
            {activeTab === 'reviews' && (
              <motion.div key="reviews" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="grid md:grid-cols-3 gap-8 mb-10">
                  {/* Rating summary */}
                  <div className="flex flex-col items-center justify-center p-6 rounded-3xl text-center"
                    style={{ background: 'white', border: '1px solid rgba(45,106,79,0.1)', boxShadow: '0 4px 20px rgba(45,106,79,0.06)' }}>
                    <div className="font-display font-black mb-1" style={{ fontSize: '4rem', color: '#1b4332', lineHeight: 1 }}>{product.rating}</div>
                    <div className="flex justify-center gap-1 mb-2">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={18} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
                          style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#e5e7eb' }} />
                      ))}
                    </div>
                    <p className="text-sm" style={{ color: '#6b7c6b' }}>{product.reviews.toLocaleString()} verified reviews</p>
                  </div>
                  {/* Bar breakdown */}
                  <div className="md:col-span-2 flex flex-col justify-center gap-2.5">
                    {ratingDist.map(({ label, value, count }) => (
                      <RatingBar key={label} label={label} value={value} count={count} />
                    ))}
                  </div>
                </div>
                {/* Review cards */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {REVIEWS.map(review => (
                    <motion.div key={review.id}
                      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                      className="p-5 rounded-2xl" style={{ background: 'white', border: '1px solid rgba(45,106,79,0.08)' }}>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                              style={{ background: 'linear-gradient(135deg,#2d6a4f,#40916c)' }}>
                              {review.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-bold" style={{ color: '#1a2e1a' }}>{review.name}</p>
                              <p className="text-xs" style={{ color: '#6b7c6b' }}>{review.location}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <div className="flex gap-0.5">
                            {[1,2,3,4,5].map(s => (
                              <Star key={s} size={12} fill={s <= review.rating ? '#d4a017' : 'none'}
                                style={{ color: s <= review.rating ? '#d4a017' : '#e5e7eb' }} />
                            ))}
                          </div>
                          <span className="text-xs" style={{ color: '#9ca3af' }}>{review.date}</span>
                        </div>
                      </div>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold mb-2"
                          style={{ background: '#d1fae5', color: '#065f46' }}>
                          <Check size={10} /> Verified Purchase
                        </span>
                      )}
                      <p className="text-sm font-bold mb-1" style={{ color: '#1a2e1a' }}>{review.title}</p>
                      <p className="text-sm leading-relaxed mb-3" style={{ color: '#4b5563' }}>{review.body}</p>
                      <button className="flex items-center gap-1.5 text-xs" style={{ color: '#6b7c6b' }}>
                        <ThumbsUp size={12} /> Helpful ({review.helpful})
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* FAQs tab */}
            {activeTab === 'faqs' && (
              <motion.div key="faqs" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="max-w-2xl">
                {[
                  { q: 'Can I mix AgroShield Pro with other pesticides?', a: 'Yes, it is compatible with most common insecticides and fertilizers. Always do a jar test before tank mixing. Avoid mixing with strongly alkaline products.' },
                  { q: 'How many sprays are needed per season?', a: 'Typically 2–3 sprays per season at 10–14 day intervals are sufficient. In severe disease pressure, up to 4 sprays may be needed.' },
                  { q: 'Is it safe for bees and beneficial insects?', a: 'When applied as directed and avoiding direct spray on flowering crops during bee activity, it has low risk to beneficial insects. Spray in early morning or evening.' },
                  { q: 'What is the pre-harvest interval (PHI)?', a: 'The pre-harvest interval is 7 days for most vegetable crops and 14 days for fruits. Do not apply within this period before harvest.' },
                  { q: 'Can I use it on organic farming?', a: 'No, AgroShield Pro contains a synthetic active ingredient (Tebuconazole) and is not approved for certified organic farming. Consider our organic range instead.' },
                ].map(({ q, a }, i) => (
                  <AccordionItem key={i} title={q} icon={MessageCircle} defaultOpen={i === 0}>
                    <p>{a}</p>
                  </AccordionItem>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Related products ── */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-xl" style={{ color: '#1a2e1a' }}>You May Also Like</h2>
            <button onClick={onShopNow} className="text-sm font-semibold" style={{ color: '#2d6a4f' }}>View All →</button>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3" style={{ scrollbarWidth: 'none' }}>
            {RELATED_PRODUCTS.map(p => <RelatedCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
