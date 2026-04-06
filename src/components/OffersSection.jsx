import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Zap, Clock, ShoppingCart, Heart, Star } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';

// Wider, taller offer card — standalone, not reusing the small ProductCard
function OfferCard({ product, index, onProductClick }) {
  const cardRef   = useRef(null);
  const [tilt, setTilt]           = useState({ x: 0, y: 0 });
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded]         = useState(false);

  const savings     = product.mrp - product.price;
  const discountPct = Math.round((savings / product.mrp) * 100);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x =  ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = -((e.clientY - rect.top)  / rect.height - 0.5) * 14;
    setTilt({ x, y });
  };

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.15s ease, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
        flexShrink: 0,
        width: 240,           // fixed width so carousel scrolls properly
      }}
      className="bg-white rounded-3xl overflow-hidden cursor-pointer group relative"
      onClick={onProductClick}
      whileHover={{ boxShadow: '0 24px 60px rgba(45,106,79,0.18)', y: -6 }}
    >
      {/* Discount ribbon */}
      <div
        className="absolute top-0 right-0 z-10 px-3 py-1.5 rounded-bl-2xl text-xs font-black text-white"
        style={{ background: `linear-gradient(135deg, ${product.badgeColor || '#2d6a4f'}, #40916c)` }}
      >
        -{discountPct}% OFF
      </div>

      {/* Wishlist */}
      <button
        onClick={() => setWishlisted(v => !v)}
        className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full flex items-center justify-center"
        style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)' }}
      >
        <Heart size={14} fill={wishlisted ? '#d4a017' : 'none'} style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }} />
      </button>

      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ height: 200, background: 'linear-gradient(135deg,#f0ebe0,#e8f5e9)' }}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />
        {/* Badge pill */}
        <div className="absolute bottom-3 left-3">
          <span
            className="px-2.5 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: product.badgeColor || '#2d6a4f' }}
          >
            {product.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-semibold mb-0.5" style={{ color: '#40916c' }}>{product.brand}</p>
        <h3
          className="font-semibold text-sm leading-tight mb-2"
          style={{ color: '#1a2e1a', minHeight: 36 }}
        >
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={11} fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
                style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#e5e7eb' }} />
            ))}
          </div>
          <span className="text-xs" style={{ color: '#6b7c6b' }}>({product.reviews?.toLocaleString()})</span>
        </div>

        {/* Price row */}
        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-xl font-black" style={{ color: '#1b4332' }}>₹{product.price}</span>
            <span className="text-xs line-through ml-2" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: '#d1fae5', color: '#065f46' }}>
            Save ₹{savings}
          </span>
        </div>

        {/* CTA */}
        <motion.button
          onClick={handleAdd}
          whileTap={{ scale: 0.96 }}
          className="w-full py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2"
          style={{
            background: added
              ? 'linear-gradient(135deg,#40916c,#52b788)'
              : 'linear-gradient(135deg,#2d6a4f,#40916c)',
          }}
        >
          <ShoppingCart size={14} />
          {added ? '✓ Added to Cart' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  );
}

// Live countdown hook
function useCountdown(initialH = 5, initialM = 42, initialS = 17) {
  const [time, setTime] = useState({ h: initialH, m: initialM, s: initialS });
  useEffect(() => {
    const id = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 0, m: 0, s: 0 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function OffersSection({ onShopNow, onProductClick }) {
  const scrollRef  = useRef(null);
  const time       = useCountdown();
  const allProducts = [...PRODUCTS, ...PRODUCTS]; // duplicate for a fuller carousel

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 260, behavior: 'smooth' });
  };

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section
      id="offers"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #f0ebe0 0%, #faf7f0 100%)' }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #2d6a4f, #d4a017, #52b788, #d4a017, #2d6a4f)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* ── Header ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-1"
            >
              <Zap size={18} fill="#d4a017" style={{ color: '#d4a017' }} />
              <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#d4a017' }}>
                Flash Sale — Limited Time
              </span>
            </motion.div>
            <h2 className="font-display font-bold" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.4rem)', color: '#1a2e1a' }}>
              Today's Best Offers
            </h2>
          </div>

          {/* Live countdown */}
          <div className="flex items-center gap-3">
            <Clock size={15} style={{ color: '#6b7c6b' }} />
            <div className="flex items-center gap-1.5">
              {[
                { val: pad(time.h), label: 'HRS' },
                { val: pad(time.m), label: 'MIN' },
                { val: pad(time.s), label: 'SEC' },
              ].map(({ val, label }, i) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="text-center">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-xl tabular-nums"
                      style={{ background: '#1b4332', color: '#f4c542', boxShadow: '0 4px 16px rgba(27,67,50,0.3)' }}
                    >
                      {val}
                    </div>
                    <div className="text-xs mt-1 font-semibold" style={{ color: '#6b7c6b' }}>{label}</div>
                  </div>
                  {i < 2 && <span className="text-xl font-black mb-4" style={{ color: '#d4a017' }}>:</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Carousel ── */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 hidden sm:flex"
            style={{ background: 'white', border: '1.5px solid rgba(45,106,79,0.18)' }}
          >
            <ChevronLeft size={20} style={{ color: '#2d6a4f' }} />
          </button>

          {/* Scrollable track */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4"
            style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch', scrollSnapType: 'x mandatory' }}
          >
            {allProducts.map((p, i) => (
              <div key={`${p.id}-${i}`} style={{ scrollSnapAlign: 'start' }}>
                <OfferCard product={p} index={i} onProductClick={onProductClick} />
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scroll(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-11 h-11 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 hidden sm:flex"
            style={{ background: 'white', border: '1.5px solid rgba(45,106,79,0.18)' }}
          >
            <ChevronRight size={20} style={{ color: '#2d6a4f' }} />
          </button>
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.button
            onClick={onShopNow}
            whileHover={{ scale: 1.04, boxShadow: '0 12px 36px rgba(45,106,79,0.2)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold text-white cursor-pointer"
            style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f,#40916c)' }}
          >
            View All Offers →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
