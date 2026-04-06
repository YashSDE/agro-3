import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Leaf } from 'lucide-react';

const FOOTER_LINKS = {
  'Shop': [
    'Seeds & Planting',
    'Crop Protection',
    'Crop Nutrition',
    'Equipment & Tools',
    'Organics',
    'Growth Promoters',
    'Animal Husbandry',
    'Brands',
  ],
  'Farmer Services': [
    'Soil Testing',
    'Crop Advisory',
    'Vedika Knowledge Hub',
    'Agri Loans',
    'Insurance',
    'Weather Forecast',
    'Market Prices',
  ],
  'Company': [
    'About AgroVedika',
    'Our Story',
    'Careers',
    'Press & Media',
    'Partner with Us',
    'Investor Relations',
    'Blog',
  ],
  'Support': [
    'Help Center',
    'Track Order',
    'Return Policy',
    'Shipping Info',
    'Contact Us',
    'Grievance Cell',
  ],
};

const SOCIAL_LINKS = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer
      style={{ background: '#0a1a0a' }}
      className="relative overflow-hidden"
    >
      {/* Top gradient border */}
      <div
        className="h-1"
        style={{ background: 'linear-gradient(90deg, #1b4332, #2d6a4f, #52b788, #d4a017, #52b788, #2d6a4f, #1b4332)' }}
      />

      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-3"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(45, 106, 79, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(212, 160, 23, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Newsletter section */}
      <div
        className="relative z-10 py-10 px-4 sm:px-6"
        style={{ borderBottom: '1px solid rgba(82, 183, 136, 0.1)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-1">
                Get Seasonal Crop Advisories
              </h3>
              <p className="text-xs" style={{ color: '#52b788' }}>
                Expert tips, exclusive deals, and crop alerts delivered to your inbox.
              </p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 sm:w-72 px-4 py-2.5 rounded-xl text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(82, 183, 136, 0.2)',
                  color: 'white',
                }}
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #2d6a4f, #40916c)' }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="relative z-10 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand column */}
            <div className="col-span-2 sm:col-span-3 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl overflow-hidden">
                  <img src="/images/logo.png" alt="AgroVedika" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="font-display font-bold text-white text-lg leading-none">AgroVedika</p>
                  <p className="text-xs" style={{ color: '#52b788' }}>Farm to Future</p>
                </div>
              </div>

              <p className="text-xs leading-relaxed mb-5" style={{ color: '#52b788', opacity: 0.8 }}>
                India’s most trusted multi-vendor agriculture commerce platform.
                Connecting farmers with premium agri inputs, expert knowledge,
                and modern farming solutions since 2020.
              </p>

              {/* Contact info */}
              <div className="flex flex-col gap-2 mb-5">
                {[
                  { icon: Phone, text: '1800-XXX-AGRO (Toll Free)' },
                  { icon: Mail, text: 'support@agrovedika.com' },
                  { icon: MapPin, text: 'Hyderabad, Telangana, India' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <Icon size={12} style={{ color: '#52b788', flexShrink: 0 }} />
                    <span className="text-xs" style={{ color: '#74c69d' }}>{text}</span>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex gap-2">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.12, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                    style={{
                      background: 'rgba(82, 183, 136, 0.1)',
                      border: '1px solid rgba(82, 183, 136, 0.2)',
                    }}
                    aria-label={label}
                  >
                    <Icon size={14} style={{ color: '#52b788' }} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links columns */}
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white text-sm mb-4">{title}</h4>
                <ul className="flex flex-col gap-2">
                  {links.map(link => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-xs transition-colors hover:text-green-300"
                        style={{ color: 'rgba(116, 198, 157, 0.7)' }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* App download */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6"
            style={{ borderTop: '1px solid rgba(82, 183, 136, 0.1)', borderBottom: '1px solid rgba(82, 183, 136, 0.1)' }}
          >
            <div>
              <p className="text-sm font-semibold text-white mb-1">Download the AgroVedika App</p>
              <p className="text-xs" style={{ color: '#52b788' }}>Shop, track, and get expert advice on the go.</p>
            </div>
            <div className="flex gap-3">
              {['App Store', 'Google Play'].map(store => (
                <motion.a
                  key={store}
                  href="#"
                  whileHover={{ scale: 1.04 }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold"
                  style={{
                    background: 'rgba(82, 183, 136, 0.1)',
                    border: '1px solid rgba(82, 183, 136, 0.25)',
                    color: '#95d5b2',
                  }}
                >
                  {store === 'App Store' ? ' ' : '🤖 '}{store}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
            <p className="text-xs" style={{ color: 'rgba(82, 183, 136, 0.5)' }}>
              © 2025 AgroVedika Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'].map(item => (
                <a
                  key={item}
                  href="#"
                  className="text-xs transition-colors hover:text-green-400"
                  style={{ color: 'rgba(82, 183, 136, 0.5)' }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
