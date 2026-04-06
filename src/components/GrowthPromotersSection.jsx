import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingCart, Leaf, ArrowRight, Star, Heart, CheckCircle2 } from 'lucide-react';
import { GROWTH_PROMOTERS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

// ─── Feature bullet items ─────────────────────────────────────────────────────
const FEATURES = [
  { icon: '🌱', label: 'Root Enhancement',   desc: 'Stronger anchoring & nutrient absorption' },
  { icon: '🌸', label: 'Prolific Flowering',  desc: 'More flowers, better fruit set'          },
  { icon: '🍎', label: 'Bigger Yield',        desc: 'Up to 30% higher crop output'            },
  { icon: '💧', label: 'Stress Tolerance',    desc: 'Drought & disease resistance'            },
];

// ─── PGR Product Card ─────────────────────────────────────────────────────────
function PGRCard({ item, index }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded]           = useState(false);
  const savings     = item.mrp - item.price;
  const discountPct = Math.round((savings / item.mrp) * 100);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, boxShadow: '0 24px 64px rgba(45,106,79,0.16)' }}
      className="bg-white rounded-2xl overflow-hidden cursor-pointer group flex flex-row gap-0"
      style={{ border: '1px solid rgba(45,106,79,0.08)' }}
    >
      {/* Left: image strip */}
      <div
        className="relative flex-shrink-0 overflow-hidden"
        style={{ width: 120, background: 'linear-gradient(135deg,#e8f5e9,#f0ebe0)' }}
      >
        {/* Top color accent */}
        <div className="absolute top-0 left-0 right-0 h-1"
          style={{ background: 'linear-gradient(90deg,#2d6a4f,#52b788,#d4a017)' }} />

        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
          style={{ minHeight: 140 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />

        {/* Tag badge */}
        <div className="absolute bottom-2 left-0 right-0 flex justify-center">
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#2d6a4f,#40916c)', fontSize: 10 }}
          >
            <Leaf size={8} fill="white" />
            {item.tag}
          </span>
        </div>
      </div>

      {/* Right: content */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs font-semibold" style={{ color: '#40916c' }}>{item.brand}</p>
            <span
              className="text-xs font-black px-2 py-0.5 rounded-full flex-shrink-0"
              style={{ background: '#fde68a', color: '#6b4226' }}
            >
              -{discountPct}%
            </span>
          </div>
          <h3 className="font-display font-bold text-sm leading-snug mb-1.5" style={{ color: '#1a2e1a' }}>
            {item.name}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: '#6b7c6b', WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {item.desc}
          </p>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-base font-black" style={{ color: '#1b4332' }}>₹{item.price}</span>
            <span className="text-xs line-through ml-1.5" style={{ color: '#9ca3af' }}>₹{item.mrp}</span>
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={() => setWishlisted(v => !v)}
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: wishlisted ? '#fef3c7' : '#f0ebe0' }}
            >
              <Heart size={13} fill={wishlisted ? '#d4a017' : 'none'} style={{ color: wishlisted ? '#d4a017' : '#6b7c6b' }} />
            </button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white"
              style={{
                background: added
                  ? 'linear-gradient(135deg,#40916c,#52b788)'
                  : 'linear-gradient(135deg,#2d6a4f,#40916c)',
              }}
            >
              <ShoppingCart size={11} />
              {added ? '✓' : 'Add'}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function GrowthPromotersSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pgr-left',
        { x: -50, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pgr-left',
            start: 'top 80%',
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
      id="growth"
      className="relative py-16 sm:py-24 overflow-hidden"
      style={{ background: '#faf7f0' }}
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `
          radial-gradient(circle at 5% 50%, rgba(45,106,79,0.06) 0%, transparent 40%),
          radial-gradient(circle at 95% 50%, rgba(212,160,23,0.06) 0%, transparent 40%)
        `,
      }} />

      {/* Giant watermark leaf */}
      <div className="absolute -right-16 top-1/2 pointer-events-none select-none"
        style={{ fontSize: 260, opacity: 0.04, transform: 'translateY(-50%) rotate(20deg)', lineHeight: 1 }}>
        🍃
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">

        {/* ── Section header (centered) ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(45,106,79,0.1)', border: '1px solid rgba(45,106,79,0.2)', color: '#2d6a4f' }}
          >
            <Leaf size={12} /> Growth Promoters & PGRs
          </div>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.8rem,4vw,3rem)', color: '#1a2e1a', lineHeight: 1.2 }}
          >
            Unlock Your Crop's{' '}
            <span style={{
              background: 'linear-gradient(135deg,#2d6a4f,#52b788)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              True Potential
            </span>
          </h2>
          <p className="text-sm max-w-xl mx-auto" style={{ color: '#6b7c6b' }}>
            Plant Growth Regulators (PGRs) and bio-stimulants that scientifically enhance
            root development, flowering, fruiting, and overall crop vigor.
          </p>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* LEFT — text + feature grid + CTA */}
          <motion.div style={{ y: textY }} className="pgr-left flex flex-col gap-6">

            {/* Feature grid — 2×2 */}
            <div className="grid grid-cols-2 gap-4">
              {FEATURES.map(({ icon, label, desc }) => (
                <div
                  key={label}
                  className="flex flex-col gap-2 p-4 rounded-2xl transition-all hover:shadow-md"
                  style={{
                    background: 'white',
                    border: '1px solid rgba(45,106,79,0.1)',
                    boxShadow: '0 2px 12px rgba(45,106,79,0.05)',
                  }}
                >
                  <span className="text-2xl">{icon}</span>
                  <p className="text-xs font-bold" style={{ color: '#1b4332' }}>{label}</p>
                  <p className="text-xs leading-relaxed" style={{ color: '#6b7c6b' }}>{desc}</p>
                </div>
              ))}
            </div>

            {/* Trust bullets */}
            <div className="flex flex-col gap-2.5">
              {[
                'Scientifically formulated by agri researchers',
                'Compatible with all major crop varieties',
                'Safe for soil microbiome & environment',
                'Results visible within 7–14 days of application',
              ].map(point => (
                <div key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#40916c' }} />
                  <span className="text-sm" style={{ color: '#4b5563' }}>{point}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.04, boxShadow: '0 12px 40px rgba(45,106,79,0.25)' }}
              whileTap={{ scale: 0.97 }}
              className="self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg,#1b4332,#2d6a4f,#40916c)' }}
            >
              Explore All PGRs
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          {/* RIGHT — product cards stacked */}
          <div className="flex flex-col gap-4">
            {GROWTH_PROMOTERS.map((item, i) => (
              <PGRCard key={item.id} item={item} index={i} />
            ))}

            {/* Bottom promo banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl p-5 flex items-center gap-4"
              style={{
                background: 'linear-gradient(135deg,#1b4332,#2d6a4f)',
                border: '1px solid rgba(82,183,136,0.2)',
              }}
            >
              <div className="text-3xl flex-shrink-0">🌿</div>
              <div className="flex-1">
                <p className="text-sm font-bold text-white mb-0.5">Bundle & Save Up to 25%</p>
                <p className="text-xs" style={{ color: '#74c69d' }}>
                  Buy any 2 PGR products and get free agri-expert consultation worth ₹500.
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(82,183,136,0.35)' }}
              >
                Shop Bundle
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
