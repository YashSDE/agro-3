import { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, ShieldCheck, Truck, Award, Users, ChevronLeft, ChevronRight } from 'lucide-react';

// Hero slides
const HERO_SLIDES = [
  {
    id: 1,
    image: '/images/hero-tractor-2.jpg',
    tag: '🚜 Equipment & Machinery',
    headline: 'Power Your Farm\nWith Premium',
    highlight: 'Equipment',
    sub: "India's largest selection of certified tractors, sprayers, drip systems & precision tools — delivered to your farm gate.",
    cta: 'Shop Equipment',
    stats: [{ v: '200+', l: 'Equipment' }, { v: '48hr', l: 'Delivery' }, { v: '₹0', l: 'Hidden Cost' }],
  },
  {
    id: 2,
    image: '/images/cat-seeds.jpg',
    tag: '🌱 Certified Seeds',
    headline: 'Grow More With\nPremium Certified',
    highlight: 'Seeds',
    sub: 'High-yield hybrid & open-pollinated seeds for every crop — rice, wheat, cotton, vegetables & more. Verified by ICAR.',
    cta: 'Shop Seeds',
    stats: [{ v: '800+', l: 'Varieties' }, { v: 'ICAR', l: 'Certified' }, { v: '40%', l: 'More Yield' }],
  },
  {
    id: 3,
    image: '/images/parallax-bg.jpg',
    tag: '🌾 Crop Protection',
    headline: 'Protect Every Crop\nWith Trusted',
    highlight: 'Solutions',
    sub: 'From fungicides to bio-pesticides — 500+ crop protection products from Bayer, Syngenta, BASF & 120+ trusted brands.',
    cta: 'Shop Now',
    stats: [{ v: '500+', l: 'Products' }, { v: '120+', l: 'Brands' }, { v: '2.4M+', l: 'Farmers' }],
  },
];

export default function HeroSection({ onShopNow }) {
  const [slide, setSlide]     = useState(0);
  const [animating, setAnim]  = useState(false);
  const heroRef  = useRef(null);
  const timerRef = useRef(null);

  // Mouse parallax
  const mouseX  = useMotionValue(0);
  const mouseY  = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 25 });
  const imgX    = useTransform(springX, [-20, 20], ['-3%', '3%']);
  const imgY    = useTransform(springY, [-10, 10], ['-2%', '2%']);
  const textX   = useTransform(springX, [-20, 20], ['1%', '-1%']);

  useEffect(() => {
    const onMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(((e.clientX - rect.left) / rect.width  - 0.5) * 40);
      mouseY.set(((e.clientY - rect.top)  / rect.height - 0.5) * 20);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Auto-advance
  useEffect(() => {
    timerRef.current = setInterval(() => goNext(), 5500);
    return () => clearInterval(timerRef.current);
  }, [slide]);

  const goTo = (idx) => {
    if (animating) return;
    setAnim(true);
    setSlide(idx);
    clearInterval(timerRef.current);
    setTimeout(() => setAnim(false), 700);
  };
  const goPrev = () => goTo((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => goTo((slide + 1) % HERO_SLIDES.length);

  const current = HERO_SLIDES[slide];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '92vh' }}
    >
      {/* Background image with parallax */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${slide}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.04 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
          style={{ x: imgX, y: imgY }}
        >
          <img
            src={current.image}
            alt="Hero background"
            className="w-full h-full object-cover"
            style={{ minHeight: '100vh' }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlays */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(105deg, rgba(10,26,10,0.88) 0%, rgba(27,67,50,0.75) 45%, rgba(27,67,50,0.25) 75%, transparent 100%)',
      }} />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to top, rgba(10,20,10,0.65) 0%, transparent 50%)',
      }} />

      {/* Bottom fade to page bg */}
      <div className="absolute bottom-0 left-0 right-0 h-28"
        style={{ background: 'linear-gradient(to top, #faf7f0, transparent)' }} />

      {/* Main content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center"
        style={{ minHeight: '92vh', paddingTop: '60px', paddingBottom: '80px' }}
      >
        <div className="max-w-2xl">

          {/* Tag pill */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-${slide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-5"
              style={{
                background: 'rgba(82,183,136,0.18)',
                border: '1px solid rgba(82,183,136,0.35)',
                color: '#95d5b2',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#52b788' }} />
              {current.tag}
            </motion.div>
          </AnimatePresence>

          {/* Headline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`h-${slide}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              style={{ x: textX }}
            >
              <h1
                className="font-display font-bold leading-tight mb-3"
                style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.4rem)', color: '#f5f5f0' }}
              >
                {current.headline.split('\n').map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
                <span style={{
                  background: 'linear-gradient(135deg, #52b788, #d4a017, #f4c542)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  {current.highlight}
                </span>
              </h1>
            </motion.div>
          </AnimatePresence>

          {/* Sub */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`sub-${slide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
              style={{ color: 'rgba(210,240,225,0.88)' }}
            >
              {current.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <motion.button
              onClick={onShopNow}
              whileHover={{ scale: 1.04, boxShadow: '0 14px 44px rgba(82,183,136,0.45)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #2d6a4f, #40916c, #52b788)',
                boxShadow: '0 8px 32px rgba(45,106,79,0.45)',
              }}
            >
              🌾 {current.cta} <ArrowRight size={16} />
            </motion.button>
            <motion.a
              href="#categories"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-semibold"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1.5px solid rgba(82,183,136,0.4)',
                color: '#d0f0e0',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Play size={14} fill="currentColor" /> Explore Categories
            </motion.a>
          </motion.div>

          {/* Stats */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`stats-${slide}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="flex gap-6 mb-8"
            >
              {current.stats.map(({ v, l }) => (
                <div key={l}>
                  <div className="font-display font-black text-xl sm:text-2xl" style={{ color: '#f4c542' }}>{v}</div>
                  <div className="text-xs font-medium" style={{ color: '#74c69d' }}>{l}</div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-5"
          >
            {[
              { icon: ShieldCheck, text: '100% Authentic'   },
              { icon: Truck,       text: '24–72hr Delivery'  },
              { icon: Award,       text: 'ICAR Certified'    },
              { icon: Users,       text: '2.4M+ Farmers'     },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon size={14} style={{ color: '#52b788' }} />
                <span className="text-xs font-medium" style={{ color: '#74c69d' }}>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          color: 'white',
        }}
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{
          background: 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          color: 'white',
        }}
      >
        <ChevronRight size={20} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="transition-all duration-300 rounded-full"
            style={{
              width: i === slide ? 28 : 8,
              height: 8,
              background: i === slide ? '#52b788' : 'rgba(255,255,255,0.35)',
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 right-6 z-20 flex flex-col items-center gap-1.5"
      >
        <span className="text-xs" style={{ color: 'rgba(82,183,136,0.8)' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
          style={{ borderColor: 'rgba(82,183,136,0.45)' }}
        >
          <div className="w-1 h-2 rounded-full" style={{ background: '#52b788' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
