import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';

// Landing page components
import UtilityStrip from './components/UtilityStrip';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import ParallaxSection from './components/ParallaxSection';
import OffersSection from './components/OffersSection';
import PestSection from './components/PestSection';
import BestSellingSection from './components/BestSellingSection';
import BrandsSection from './components/BrandsSection';
import GrowthPromotersSection from './components/GrowthPromotersSection';
import BlogSection from './components/BlogSection';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';

// Shop page
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // null = landing, { category } = shop, { product } = pdp
  const [shopState, setShopState] = useState(null);
  const [pdpOpen, setPdpOpen]     = useState(false);

  const goToShop = (category = null) => {
    setShopState({ category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setShopState(null);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
  };

  useEffect(() => {
    if (shopState !== null) return; // don't set up on shop page

    ScrollTrigger.defaults({ markers: false });
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [shopState]);

  return (
    <AnimatePresence mode="wait">
      {pdpOpen ? (
        /* ─── Product Detail Page ────────────────────────────────────── */
        <motion.div
          key="pdp"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProductDetailPage
            onBack={() => setPdpOpen(false)}
            onShopNow={() => { setPdpOpen(false); goToShop(null); }}
          />
        </motion.div>
      ) : shopState !== null ? (
        /* ─── Shop Page ─────────────────────────────────────────────── */
        <motion.div
          key="shop"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ShopPage
            onBack={goHome}
            initialCategory={shopState.category}
            onProductClick={() => setPdpOpen(true)}
          />
        </motion.div>
      ) : (
        /* ─── Landing Page ───────────────────────────────────────────── */
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="min-h-screen"
          style={{ background: '#faf7f0' }}
        >
          {/* Top utility strip */}
          <UtilityStrip />

          {/* Sticky navbar — pass goToShop for "Shop Now" */}
          <Navbar onShopNow={() => goToShop(null)} />

          {/* Main content */}
          <main>
            {/* 1. Hero with 3D */}
            <HeroSection onShopNow={() => goToShop(null)} />

            {/* 2. Categories — leaf cursor scoped here only */}
            <CategorySection onNavigate={(cat) => goToShop(cat)} />

            {/* 3. Parallax storytelling */}
            <ParallaxSection onShopNow={() => goToShop(null)} />

            {/* 4. Today's offers */}
            <OffersSection onShopNow={() => goToShop(null)} onProductClick={() => setPdpOpen(true)} />

            {/* 5. Pest & disease */}
            <PestSection />

            {/* 6. Best sellers */}
            <BestSellingSection onProductClick={() => setPdpOpen(true)} />

            {/* 7. Brands showcase */}
            <BrandsSection />

            {/* 8. Growth promoters */}
            <GrowthPromotersSection />

            {/* 9. Blog / Vedika */}
            <BlogSection />

            {/* 10. Trust band */}
            <TrustSection />
          </main>

          {/* Footer */}
          <Footer onShopNow={() => goToShop(null)} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
