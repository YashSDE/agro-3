import { useRef } from 'react';
import { motion } from 'framer-motion';
import { BRANDS } from '../data/siteData';

// Brand colors for visual variety
const BRAND_COLORS = [
  '#2d6a4f', '#40916c', '#1b4332', '#6b4226', '#a0522d',
  '#d4a017', '#52b788', '#74c69d', '#2d4a1a', '#40691a',
  '#1a3a2a', '#8b6914', '#3d6b1a', '#1e4d2b', '#5c8a3c', '#2e5f1e',
];

function BrandCard({ brand, index }) {
  const color = BRAND_COLORS[index % BRAND_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{
        scale: 1.08,
        boxShadow: `0 16px 48px ${color}30`,
        y: -4,
      }}
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{
        background: 'white',
        border: '1.5px solid rgba(45, 106, 79, 0.1)',
        padding: '20px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        minHeight: '90px',
        justifyContent: 'center',
      }}
    >
      {/* Hover color fill */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ background: `${color}08` }}
      />

      {/* Brand initial / logo placeholder */}
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0 relative z-10"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)` }}
      >
        {brand.initial}
      </div>

      <p
        className="text-xs font-semibold text-center relative z-10 transition-colors group-hover:text-green-700"
        style={{ color: '#243324' }}
      >
        {brand.name}
      </p>
    </motion.div>
  );
}

export default function BrandsSection() {
  // Duplicate for infinite marquee
  const marqueeItems = [...BRANDS, ...BRANDS];

  return (
    <section
      id="brands"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1b4332 0%, #2d6a4f 50%, #1b4332 100%)' }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #52b788 0px, #52b788 1px, transparent 1px, transparent 40px),
            repeating-linear-gradient(-45deg, #52b788 0px, #52b788 1px, transparent 1px, transparent 40px)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(82, 183, 136, 0.15)',
              border: '1px solid rgba(82, 183, 136, 0.3)',
              color: '#95d5b2',
            }}
          >
            🏆 Premium Brands
          </div>
          <h2
            className="font-display font-bold text-white mb-3"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)' }}
          >
            120+ Trusted Agri Brands
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: '#74c69d' }}>
            From global giants to homegrown champions — every brand on AgroVedika is
            authorized, verified, and farmer-approved.
          </p>
        </motion.div>

        {/* Brand grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3 mb-10">
          {BRANDS.map((brand, i) => (
            <BrandCard key={brand.id} brand={brand} index={i} />
          ))}
        </div>

        {/* Animated marquee strip */}
        <div className="overflow-hidden mt-8 py-4">
          <div className="flex gap-6 animate-marquee" style={{ width: 'max-content' }}>
            {marqueeItems.map((brand, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full whitespace-nowrap flex-shrink-0"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(82, 183, 136, 0.2)',
                  color: '#95d5b2',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                <span
                  className="w-5 h-5 rounded flex items-center justify-center text-white"
                  style={{ background: BRAND_COLORS[i % BRAND_COLORS.length], fontSize: '9px', fontWeight: 700 }}
                >
                  {brand.initial}
                </span>
                {brand.name}
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(82, 183, 136, 0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold"
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: '1.5px solid rgba(82, 183, 136, 0.4)',
              color: 'white',
              backdropFilter: 'blur(10px)',
            }}
          >
            Browse All Brands →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
