import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, TrendingUp, Flame } from 'lucide-react';
import { BEST_SELLERS } from '../data/siteData';

function BestSellerCard({ product, index, onProductClick }) {
  const cardRef = useRef(null);
  const [tilt, setTilt]             = useState({ x: 0, y: 0 });
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded]           = useState(false);

  const discountPct = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const savings     = product.mrp - product.price;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x =  ((e.clientX - rect.left) / rect.width  - 0.5) * 16;
    const y = -((e.clientY - rect.top)  / rect.height - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y * 0.5}deg) rotateY(${tilt.x * 0.5}deg)`,
        transition: 'transform 0.18s ease',
        transformStyle: 'preserve-3d',
      }}
      className="bg-white rounded-3xl overflow-hidden cursor-pointer group flex flex-col"
      onClick={onProductClick || undefined}
      whileHover={{ boxShadow: '0 28px 72px rgba(45,106,79,0.18)', y: -6 }}
    >
      {/* Image — full width on top */}
      <div
        className="relative overflow-hidden flex-shrink-0"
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

        {/* Rank badge — top left */}
        <div
          className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white shadow-lg"
          style={{ background: 'linear-gradient(135deg,#d4a017,#f4c542)' }}
        >
          #{index + 1}
        </div>

        {/* Discount badge — top right */}
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-black text-white"
          style={{ background: '#2d6a4f' }}
        >
          -{discountPct}%
        </div>

        {/* Sold count strip — bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-1.5 py-1.5"
          style={{ background: 'rgba(27,67,50,0.82)', backdropFilter: 'blur(4px)' }}
        >
          <Flame size={12} style={{ color: '#f4c542' }} />
          <span className="text-xs font-bold text-white">{product.sold}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold mb-0.5" style={{ color: '#40916c' }}>{product.brand}</p>
        <h3 className="text-sm font-bold leading-snug mb-2 flex-1" style={{ color: '#1a2e1a' }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={11}
                fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
                style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#e5e7eb' }}
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: '#6b7c6b' }}>
            {product.rating} ({product.reviews?.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mb-3">
          <div className="flex flex-col">
            <span className="text-xl font-black" style={{ color: '#1b4332' }}>₹{product.price}</span>
            <span className="text-xs line-through" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
          </div>
          <span
            className="text-xs font-bold px-2 py-1 rounded-xl"
            style={{ background: '#d1fae5', color: '#065f46' }}
          >
            Save ₹{savings}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleAdd}
            className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
            style={{
              background: added
                ? 'linear-gradient(135deg,#40916c,#52b788)'
                : 'linear-gradient(135deg,#2d6a4f,#40916c)',
            }}
          >
            <ShoppingCart size={13} />
            {added ? '✓ Added' : 'Add to Cart'}
          </motion.button>
          <button
            onClick={() => setWishlisted(v => !v)}
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
            style={{ background: wishlisted ? '#fef3c7' : '#f0ebe0' }}
          >
            <Heart
              size={14}
              fill={wishlisted ? '#d4a017' : 'none'}
              style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }}
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function BestSellingSection({ onProductClick }) {
  return (
    <section
      id="bestsellers"
      className="relative py-16 sm:py-24"
      style={{ background: 'linear-gradient(180deg,#f5f0e8 0%,#faf7f0 100%)' }}
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(212,160,23,0.07) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(45,106,79,0.06) 0%, transparent 50%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(212,160,23,0.1)',
              border: '1px solid rgba(212,160,23,0.25)',
              color: '#d4a017',
            }}
          >
            <TrendingUp size={12} /> Best Sellers
          </div>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.6rem,3.5vw,2.5rem)', color: '#1a2e1a' }}
          >
            Farmer's Top Picks
          </h2>
          <p className="text-sm max-w-lg mx-auto" style={{ color: '#6b7c6b' }}>
            Products that have earned the trust of millions of farmers through proven results season after season.
          </p>
        </motion.div>

        {/* 4-column grid on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEST_SELLERS.map((product, i) => (
            <BestSellerCard key={product.id} product={product} index={i} onProductClick={onProductClick || (() => {})} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.04, boxShadow: '0 12px 36px rgba(45,106,79,0.2)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f,#40916c)' }}
          >
            See All Best Sellers →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
