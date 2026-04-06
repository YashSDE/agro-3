import { motion } from 'framer-motion';
import { Clock, User, ArrowRight, BookOpen } from 'lucide-react';
import { BLOGS } from '../data/siteData';

function BlogCard({ post, index, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: '0 24px 64px rgba(45, 106, 79, 0.12)' }}
      className="bg-white rounded-3xl overflow-hidden cursor-pointer group"
      style={{ border: '1px solid rgba(45, 106, 79, 0.08)' }}
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ height: featured ? '220px' : '180px' }}
      >
        <motion.img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span
            className="px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #2d6a4f, #40916c)' }}
          >
            {post.category}
          </span>
        </div>

        {/* Read time */}
        <div
          className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium"
          style={{ background: 'rgba(0,0,0,0.6)', color: 'white', backdropFilter: 'blur(8px)' }}
        >
          <Clock size={10} />
          {post.readTime}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <User size={12} style={{ color: '#6b7c6b' }} />
          <span className="text-xs" style={{ color: '#6b7c6b' }}>{post.author}</span>
          <span style={{ color: '#d1d5db' }}>·</span>
          <span className="text-xs" style={{ color: '#6b7c6b' }}>{post.date}</span>
        </div>

        <h3
          className="font-display font-bold leading-tight mb-3 group-hover:text-green-700 transition-colors"
          style={{
            fontSize: featured ? '1.05rem' : '0.9rem',
            color: '#1a2e1a',
            lineHeight: 1.4,
          }}
        >
          {post.title}
        </h3>

        <p
          className="text-xs leading-relaxed mb-4"
          style={{ color: '#6b7c6b' }}
        >
          {post.excerpt}
        </p>

        <div
          className="flex items-center gap-1.5 text-xs font-semibold group-hover:gap-2.5 transition-all"
          style={{ color: '#2d6a4f' }}
        >
          Read Article
          <ArrowRight size={13} />
        </div>
      </div>
    </motion.article>
  );
}

export default function BlogSection() {
  return (
    <section
      id="vedika"
      className="relative py-16 sm:py-24"
      style={{ background: 'linear-gradient(180deg, #f0ebe0 0%, #faf7f0 100%)' }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 50%, rgba(212, 160, 23, 0.05) 0%, transparent 40%),
            radial-gradient(circle at 85% 30%, rgba(45, 106, 79, 0.05) 0%, transparent 40%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: 'rgba(212, 160, 23, 0.1)',
              border: '1px solid rgba(212, 160, 23, 0.25)',
              color: '#d4a017',
            }}
          >
            <BookOpen size={12} /> Vedika Knowledge Hub
          </div>
          <h2
            className="font-display font-bold mb-3"
            style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', color: '#1a2e1a' }}
          >
            Learn, Grow, Prosper
          </h2>
          <p className="text-sm max-w-lg mx-auto" style={{ color: '#6b7c6b' }}>
            Expert articles, crop guides, seasonal advisories, and agri-tech insights
            curated by certified agronomists and farming experts.
          </p>
        </motion.div>

        {/* Blog grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOGS.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} featured={i === 0} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <div
            className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, #1b4332, #2d6a4f)',
              border: '1px solid rgba(82, 183, 136, 0.2)',
            }}
          >
            <div className="text-left">
              <p className="font-display font-bold text-white text-base">Join Vedika — Free Advisory for Every Farmer</p>
              <p className="text-xs" style={{ color: '#74c69d' }}>Ask questions, get crop-specific guidance, and access 1000+ articles.</p>
            </div>
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(82,183,136,0.4)', backdropFilter: 'blur(8px)' }}
            >
              Explore Vedika
              <ArrowRight size={14} />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
