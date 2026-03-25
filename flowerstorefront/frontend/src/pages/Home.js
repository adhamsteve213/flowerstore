import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowRight, HiSparkles } from 'react-icons/hi';
import { productAPI } from '../api';
import ProductCard from '../components/product/ProductCard';

const FloatingPetal = ({ delay, left, size, duration }) => (
  <div
    className="petal"
    style={{
      left: `${left}%`,
      width: `${size}px`,
      height: `${size}px`,
      animation: `petalFall ${duration}s linear ${delay}s infinite`,
      top: '-20px',
    }}
  />
);

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  const petals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        delay: Math.random() * 10,
        left: Math.random() * 100,
        size: 8 + Math.random() * 15,
        duration: 8 + Math.random() * 8,
      })),
    []
  );

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await productAPI.getAll(0, 8);
        setFeatured(data.content || []);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Floating Petals */}
      {petals.map((p) => (
        <FloatingPetal key={p.id} {...p} />
      ))}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        {/* Decorative Blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow" />

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-medium text-rose-600 shadow-lg mb-8"
            >
              <HiSparkles className="w-4 h-4" />
              Fresh Flowers, Delivered With Love
              <HiSparkles className="w-4 h-4" />
            </motion.div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-gray-800">Make Every</span>
              <br />
              <span className="gradient-text">Moment Bloom</span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Discover our handpicked collection of premium flowers, delivered fresh
              to your doorstep. Perfect for every occasion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/flowers" className="btn-primary text-lg flex items-center gap-2 justify-center">
                Shop Now <HiArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/flowers" className="btn-outline text-lg flex items-center gap-2 justify-center">
                Browse Collection
              </Link>
            </motion.div>
          </motion.div>

          {/* 3D Floating Cards */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-20 relative perspective-1000"
          >
            <div className="flex justify-center gap-4 md:gap-8">
              {['🌹', '🌷', '🌻', '🌸', '💐'].map((flower, i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -15, 0],
                    rotateY: [0, 10, 0],
                    rotateX: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay: i * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-16 h-16 md:w-24 md:h-24 bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-xl flex items-center justify-center text-3xl md:text-5xl preserve-3d"
                >
                  {flower}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '500+', label: 'Flower Varieties' },
              { value: '10K+', label: 'Happy Customers' },
              { value: '100%', label: 'Fresh Guarantee' },
              { value: '24/7', label: 'Customer Support' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <p className="text-3xl font-bold gradient-text mb-1">{stat.value}</p>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">
              Featured <span className="gradient-text">Flowers</span>
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Our most loved arrangements, handpicked for every special moment
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg animate-pulse">
                  <div className="aspect-square bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-5 bg-gray-200 rounded-lg w-3/4" />
                    <div className="h-4 bg-gray-200 rounded-lg w-1/2" />
                    <div className="h-8 bg-gray-200 rounded-lg w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/flowers" className="btn-outline inline-flex items-center gap-2">
              View All Flowers <HiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2230%22%20height%3D%2230%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%2215%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.1)%22%2F%3E%3C%2Fsvg%3E')] "/>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 relative z-10" style={{ fontFamily: "'Playfair Display', serif" }}>
              Ready to Spread Joy?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8 relative z-10">
              Order stunning flower arrangements and make someone's day extra special
            </p>
            <Link to="/flowers" className="inline-flex items-center gap-2 bg-white text-rose-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-rose-50 transition-all duration-300 hover:scale-105 shadow-xl relative z-10">
              Start Shopping <HiArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200/50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            © 2026 Bloom & Petal. All rights reserved. Made with 🌸 and love.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
