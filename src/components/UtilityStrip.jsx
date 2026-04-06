import { motion } from 'framer-motion';
import { Phone, Headphones, Package, MapPin, ChevronRight } from 'lucide-react';

const STRIP_ITEMS = [
  { icon: Phone, text: 'Call: 1800-XXX-AGRO', href: '#' },
  { icon: Headphones, text: 'Expert Support 24/7', href: '#' },
  { icon: Package, text: 'Track Your Order', href: '#' },
  { icon: MapPin, text: 'Find Nearest Agri Store', href: '#' },
];

export default function UtilityStrip() {
  return (
    <div
      style={{
        background: 'linear-gradient(90deg, #1b4332 0%, #2d6a4f 50%, #1b4332 100%)',
      }}
      className="w-full py-1.5 px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* Marquee on mobile, static on desktop */}
        <div className="hidden md:flex items-center gap-6 flex-wrap">
          {STRIP_ITEMS.map(({ icon: Icon, text, href }) => (
            <a
              key={text}
              href={href}
              className="flex items-center gap-1.5 text-xs font-medium text-green-100 hover:text-white transition-colors group"
            >
              <Icon size={12} className="text-green-300" />
              <span>{text}</span>
              <ChevronRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        {/* Mobile marquee */}
        <div className="md:hidden flex overflow-hidden w-full">
          <motion.div
            animate={{ x: [0, -600] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            {[...STRIP_ITEMS, ...STRIP_ITEMS].map(({ icon: Icon, text }, i) => (
              <span key={i} className="flex items-center gap-1.5 text-xs text-green-100">
                <Icon size={11} className="text-green-300" />
                {text}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="text-xs text-green-200 font-mono">🌱 Free delivery above ₹999</span>
          <span className="text-green-600">|</span>
          <span className="text-xs text-green-200 font-mono">★ 4.9/5 Farmer Rating</span>
        </div>
      </div>
    </div>
  );
}
