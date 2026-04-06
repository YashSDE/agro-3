import { motion } from 'framer-motion';
import { TRUST_ITEMS } from '../data/siteData';

export default function TrustSection() {
  return (
    <section
      className="relative py-14 sm:py-20"
      style={{
        background: 'linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #1b4332 100%)',
      }}
    >
      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, #52b788 0px, #52b788 1px, transparent 1px, transparent 60px),
            repeating-linear-gradient(90deg, #52b788 0px, #52b788 1px, transparent 1px, transparent 60px)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2
            className="font-display font-bold text-white mb-2"
            style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)' }}
          >
            Why 2.4 Million Farmers Trust AgroVedika
          </h2>
          <p className="text-sm" style={{ color: '#74c69d' }}>
            Built for farmers, by farmers. Every feature designed for real agri-commerce.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {TRUST_ITEMS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="flex flex-col items-center text-center p-5 rounded-2xl cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(82, 183, 136, 0.2)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-xs text-white mb-2 leading-tight">{item.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: '#74c69d', opacity: 0.85 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 pt-8"
          style={{ borderTop: '1px solid rgba(82, 183, 136, 0.2)' }}
        >
          {[
            { label: 'CIB Registered', icon: '✅' },
            { label: 'FCO Compliant', icon: '✅' },
            { label: 'ISO 9001:2015', icon: '✅' },
            { label: 'FSSAI Approved', icon: '✅' },
            { label: 'Startup India', icon: '✅' },
          ].map(({ label, icon }) => (
            <div key={label} className="flex items-center gap-2 text-xs" style={{ color: '#95d5b2' }}>
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
