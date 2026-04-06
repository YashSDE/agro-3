import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STORY_CARDS = [
  {
    id: 1,
    emoji: '🌾',
    title: 'Shop by Crop',
    desc: 'Rice, Wheat, Cotton, Maize, Soybean, Tomato, Onion — get crop-specific inputs curated by agri experts.',
    bg: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%)',
    accent: '#52b788',
    tags: ['Kharif', 'Rabi', 'Zaid'],
  },
  {
    id: 2,
    emoji: '🔍',
    title: 'Shop by Issue',
    desc: 'Facing yellowing leaves, stunted growth, or pest attack? Diagnose and shop by crop problem instantly.',
    bg: 'linear-gradient(135deg, #6b4226 0%, #a0522d 100%)',
    accent: '#d4a017',
    tags: ['Pest', 'Disease', 'Deficiency'],
  },
  {
    id: 3,
    emoji: '📅',
    title: 'Farm Stage Guide',
    desc: 'Sowing, Vegetative, Flowering, Fruiting, Harvest — get the right product for every growth stage.',
    bg: 'linear-gradient(135deg, #1a3a2a 0%, #2d6a4f 100%)',
    accent: '#74c69d',
    tags: ['Sowing', 'Growth', 'Harvest'],
  },
  {
    id: 4,
    emoji: '✅',
    title: 'Trusted Solutions',
    desc: 'Every product on AgroVedika is quality-verified, government-approved, and farmer-tested for real results.',
    bg: 'linear-gradient(135deg, #2d4a1a 0%, #40691a 100%)',
    accent: '#95d5b2',
    tags: ['Certified', 'Verified', 'Trusted'],
  },
];

function StoryCard({ card, index }) {
  const ref = useRef(null);
  const inView = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 60,
          scale: 0.92,
          rotateX: 8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          duration: 0.9,
          delay: index * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [index]);

  return (
    <motion.div
      ref={ref}
      whileHover={{
        y: -8,
        boxShadow: `0 32px 64px rgba(0,0,0,0.25)`,
        transition: { duration: 0.3 },
      }}
      className="relative overflow-hidden rounded-3xl p-7 cursor-pointer group"
      style={{
        background: card.bg,
        border: '1px solid rgba(255,255,255,0.1)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Noise texture */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `radial-gradient(circle at 80% 20%, ${card.accent}30 0%, transparent 60%)`,
      }} />

      <div className="relative z-10">
        <div className="text-4xl mb-4">{card.emoji}</div>
        <h3 className="font-display font-bold text-xl text-white mb-3">{card.title}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.7)' }}>{card.desc}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {card.tags.map(tag => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: `${card.accent}25`, color: card.accent, border: `1px solid ${card.accent}40` }}
            >
              {tag}
            </span>
          ))}
        </div>

        <motion.div
          className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
          style={{ color: card.accent }}
        >
          Explore Now
          <ArrowRight size={16} />
        </motion.div>
      </div>

      {/* Corner decoration */}
      <div
        className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-20"
        style={{ background: card.accent }}
      />
    </motion.div>
  );
}

export default function ParallaxSection({ onShopNow }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1.02]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.parallax-text-block', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-32 overflow-hidden"
      style={{ background: '#0a1a0a' }}
    >
      {/* Parallax background */}
      <motion.div
        ref={bgRef}
        style={{ y: bgY, scale }}
        className="absolute inset-0"
      >
        <img
          src="/images/parallax-bg.jpg"
          alt="Farm field"
          className="w-full h-full object-cover"
          style={{ opacity: 0.25 }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #0a1a0a 0%, rgba(10,26,10,0.5) 50%, #0a1a0a 100%)',
          }}
        />
      </motion.div>

      {/* Green glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(45, 106, 79, 0.2) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          style={{ y: textY }}
          className="parallax-text-block text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(82, 183, 136, 0.15)',
              border: '1px solid rgba(82, 183, 136, 0.3)',
              color: '#52b788',
            }}
          >
            📍 Smart Discovery
          </div>
          <h2
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
          >
            The Smartest Way
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #52b788, #d4a017)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              to Shop for Your Farm
            </span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: '#74c69d' }}>
            Navigate by crop, by problem, by season, or by growth stage.
            AgroVedika makes discovery effortless for every farmer.
          </p>
        </motion.div>

        {/* Story cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STORY_CARDS.map((card, i) => (
            <StoryCard key={card.id} card={card} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-sm mb-4" style={{ color: '#52b788' }}>Trusted by 2.4 million farmers across India</p>
          <motion.button
            onClick={onShopNow}
            whileHover={{ scale: 1.04, boxShadow: '0 16px 48px rgba(82, 183, 136, 0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-bold text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #2d6a4f, #40916c, #52b788)',
              boxShadow: '0 8px 32px rgba(45, 106, 79, 0.3)',
            }}
          >
            Start Shopping Now
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
