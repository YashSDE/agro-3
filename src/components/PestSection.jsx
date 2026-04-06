import { useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PESTS } from '../data/siteData';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

function PestCard({ pest, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ y: -6, boxShadow: `0 20px 48px ${pest.color}30` }}
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{ border: `1.5px solid ${pest.color}30` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '120px' }}>
        <motion.img
          src={pest.image}
          alt={pest.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to top, ${pest.color}cc, transparent)` }}
        />
        <div className="absolute bottom-2 left-0 right-0 text-center">
          <span className="text-2xl">{pest.icon}</span>
        </div>
      </div>

      {/* Label */}
      <div
        className="px-3 py-2.5 text-center"
        style={{ background: 'white' }}
      >
        <p className="text-xs font-bold" style={{ color: pest.color }}>{pest.name}</p>
        <p className="text-xs mt-0.5" style={{ color: '#6b7c6b' }}>Shop Solutions</p>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: `${pest.color}e0`, backdropFilter: 'blur(4px)' }}
      >
        <div className="text-center text-white">
          <div className="text-3xl mb-1">{pest.icon}</div>
          <p className="text-xs font-bold">{pest.name}</p>
          <p className="text-xs opacity-80">View Products →</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PestSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pest-title',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.pest-title',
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
      id="pest"
      className="relative py-16 sm:py-24"
      style={{ background: 'linear-gradient(180deg, #faf7f0 0%, #f5f0e8 100%)' }}
    >
      {/* Decorative */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(107, 66, 38, 0.05) 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, rgba(45, 106, 79, 0.05) 0%, transparent 40%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="pest-title text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(107, 66, 38, 0.1)',
              border: '1px solid rgba(107, 66, 38, 0.2)',
              color: '#6b4226',
            }}
          >
            🔎 Shop by Issue
          </div>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', color: '#1a2e1a' }}
          >
            Identify & Treat Any Crop Problem
          </h2>
          <p className="text-sm max-w-lg mx-auto" style={{ color: '#6b7c6b' }}>
            From aphid infestations to fungal blights — browse by pest or disease and get
            expert-recommended solutions instantly.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {PESTS.map((pest, i) => (
            <PestCard key={pest.id} pest={pest} index={i} />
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
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl text-sm font-bold"
            style={{
              background: 'linear-gradient(135deg, #6b4226, #a0522d)',
              color: 'white',
            }}
          >
            View All Pests & Diseases
            <span>→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
