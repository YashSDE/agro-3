import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star, Zap } from 'lucide-react';

export default function ProductCard({ product, index = 0, onProductClick }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const savings = product.mrp - product.price;
  const discountPct = Math.round((savings / product.mrp) * 100);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: 'transform 0.15s ease',
        transformStyle: 'preserve-3d',
      }}
      onClick={onProductClick}
      className="relative bg-white rounded-3xl overflow-hidden group cursor-pointer product-card"
      whileHover={{
        boxShadow: '0 24px 64px rgba(45, 106, 79, 0.15), 0 8px 24px rgba(0,0,0,0.08)',
      }}
    >
      {/* Badge */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="px-3 py-1 rounded-full text-xs font-bold text-white"
          style={{ background: product.badgeColor || '#2d6a4f' }}
        >
          {product.badge}
        </span>
      </div>

      {/* Discount badge */}
      <div className="absolute top-3 right-12 z-10">
        <span
          className="px-2 py-1 rounded-full text-xs font-bold"
          style={{ background: '#fde68a', color: '#6b4226' }}
        >
          -{discountPct}%
        </span>
      </div>

      {/* Wishlist */}
      <button
        onClick={() => setWishlisted(v => !v)}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)' }}
      >
        <Heart
          size={15}
          fill={wishlisted ? '#d4a017' : 'none'}
          style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }}
        />
      </button>

      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ height: '180px', background: 'linear-gradient(135deg, #f0ebe0, #e8f5e9)' }}
      >
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to top, rgba(45,106,79,0.1), transparent)' }}
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-semibold mb-1" style={{ color: '#40916c' }}>{product.brand}</p>
        <h3 className="text-sm font-semibold leading-tight mb-2" style={{ color: '#1a2e1a' }}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star
                key={s}
                size={11}
                fill={s <= Math.round(product.rating) ? '#d4a017' : 'none'}
                style={{ color: s <= Math.round(product.rating) ? '#d4a017' : '#d1d5db' }}
              />
            ))}
          </div>
          <span className="text-xs" style={{ color: '#6b7c6b' }}>({product.reviews?.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-end gap-2 mb-3">
          <span className="text-lg font-bold" style={{ color: '#1b4332' }}>₹{product.price}</span>
          <span className="text-sm line-through" style={{ color: '#9ca3af' }}>₹{product.mrp}</span>
          <span className="text-xs font-semibold" style={{ color: '#40916c' }}>Save ₹{savings}</span>
        </div>

        {/* Add to cart */}
        <motion.button
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all"
          style={{
            background: addedToCart
              ? 'linear-gradient(135deg, #40916c, #52b788)'
              : 'linear-gradient(135deg, #2d6a4f, #40916c)',
          }}
        >
          {addedToCart ? (
            <>✓ Added to Cart</>
          ) : (
            <><ShoppingCart size={14} /> Add to Cart</>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
