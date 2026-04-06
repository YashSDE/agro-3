import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CATEGORIES } from '../data/siteData';
import CategoryLeafCursor from './CategoryLeafCursor';

gsap.registerPlugin(ScrollTrigger);

// ─── Single category circle ───────────────────────────────────────────────────
function CategoryCircle({ cat, index, onNavigate }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.78 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.065, ease: [0.34, 1.56, 0.64, 1] }}
      onClick={() => onNavigate && onNavigate(cat)}
      /* ↓ class "category-circle" is the selector used by CategoryLeafCursor for hover-burst */
      className="category-circle flex flex-col items-center gap-3 cursor-pointer group relative"
      style={{ zIndex: 10 }}
    >
      {/* ── Circle wrapper ── */}
      <div className="relative">

        {/* Glow halo — subtle always, bright on hover */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          initial={{ opacity: 0.25, scale: 1 }}
          whileHover={{ opacity: 1, scale: 1.22 }}
          transition={{ duration: 0.35 }}
          style={{
            background: `radial-gradient(circle, ${cat.color}55 0%, transparent 70%)`,
            filter: 'blur(12px)',
          }}
        />

        {/* Animated border ring */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          initial={{ opacity: 0, scale: 1.04 }}
          whileHover={{ opacity: 1, scale: 1.09 }}
          transition={{ duration: 0.3 }}
          style={{
            inset: '-5px',
            border: `2.5px solid ${cat.color}`,
            boxShadow: `0 0 18px ${cat.color}90, inset 0 0 8px ${cat.color}25`,
          }}
        />

        {/* Image circle */}
        <div
          className="relative overflow-hidden rounded-full"
          style={{
            width: 'clamp(82px, 10vw, 112px)',
            height: 'clamp(82px, 10vw, 112px)',
            border: '3px solid rgba(255,255,255,0.88)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.6)',
          }}
        >
          <motion.img
            src={cat.image}
            alt={cat.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            loading="lazy"
          />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 rounded-full flex items-center justify-center"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
            style={{ background: `${cat.color}b8`, backdropFilter: 'blur(3px)' }}
          >
            <span className="text-white text-xs font-bold drop-shadow">Shop →</span>
          </motion.div>
        </div>
      </div>

      {/* ── Label ── */}
      <div className="text-center">
        <p
          className="font-semibold text-sm leading-tight transition-colors group-hover:text-green-700"
          style={{ color: '#1a2e1a' }}
        >
          {cat.name}
        </p>
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs mt-0.5"
          style={{ color: cat.color }}
        >
          {cat.count}
        </motion.p>
      </div>
    </motion.div>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────
export default function CategorySection({ onNavigate }) {
  const sectionRef = useRef(null);
  const titleRef   = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #faf7f0 0%, #f0ebe0 100%)', isolation: 'isolate' }}
    >
      {/* ── Leaf effects: ambient rain + mouse trail + hover burst ── */}
      <CategoryLeafCursor sectionRef={sectionRef} />

      {/* Radial bg glows — z:2, above canvas(z:1), below content(z:10) */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2,
        backgroundImage: `
          radial-gradient(circle at 10% 50%, rgba(45,106,79,0.06) 0%, transparent 50%),
          radial-gradient(circle at 90% 50%, rgba(212,160,23,0.06) 0%, transparent 50%)
        `,
      }} />



      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative" style={{ zIndex: 10 }}>

        {/* ── Section header ── */}
        <div ref={titleRef} className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(45,106,79,0.1)',
              border: '1px solid rgba(45,106,79,0.2)',
              color: '#2d6a4f',
            }}
          >
            🌾 Explore Categories
          </motion.div>

          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#1a2e1a' }}
          >
            Everything Your Farm Needs
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#6b7c6b' }}>
            From certified seeds to precision equipment — discover our complete taxonomy of
            agricultural products curated for every crop and every farmer.
          </p>
        </div>

        {/* ── Category circles ── */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-x-4 gap-y-8 justify-items-center">
          {CATEGORIES.map((cat, i) => (
            <CategoryCircle
              key={cat.id}
              cat={cat}
              index={i}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* ── View all ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            onClick={() => onNavigate && onNavigate(null)}
            whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(45,106,79,0.25)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold text-white cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f, #40916c)' }}
          >
            View All Categories
            <span>→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
