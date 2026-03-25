import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHeart, HiOutlineHeart, HiShoppingCart, HiPlus, HiMinus, HiArrowLeft, HiStar } from 'react-icons/hi';
import { productAPI, getImageUrl } from '../api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isInCart, getQuantity, getItemId, addToCart, updateQuantity, removeItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await productAPI.getById(id);
        setProduct(data);
      } catch {
        navigate('/flowers');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  if (loading) return <LoadingSpinner text="Loading product..." />;
  if (!product) return null;

  const inCart = isInCart(product.id);
  const quantity = getQuantity(product.id);
  const itemId = getItemId(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    await addToCart(product.id, 1);
  };

  const handleIncrement = async () => {
    if (itemId) await updateQuantity(itemId, quantity + 1);
  };

  const handleDecrement = async () => {
    if (quantity <= 1) { if (itemId) await removeItem(itemId); }
    else { if (itemId) await updateQuantity(itemId, quantity - 1); }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    await toggleWishlist(product.id);
  };

  return (
    <div className="page-container">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-rose-500 font-medium mb-6 transition-colors"
      >
        <HiArrowLeft className="w-5 h-5" />
        Back
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="perspective-1000"
        >
          <motion.div
            whileHover={{ rotateY: -5, rotateX: 3, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-rose-50 to-pink-50 preserve-3d"
          >
            {!imgLoaded && (
              <div className="aspect-square shimmer-bg bg-gray-200" />
            )}
            <img
              src={getImageUrl(product.id)}
              alt={product.name}
              onLoad={() => setImgLoaded(true)}
              className={`w-full aspect-square object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
            {product.category && (
              <div className="absolute top-4 left-4 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-600 shadow-lg">
                {product.category}
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            {product.name}
          </h1>

          {/* Rating Placeholder */}
          <div className="flex items-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <HiStar key={star} className="w-5 h-5 text-amber-400" />
            ))}
            <span className="text-sm text-gray-500 ml-2">(4.8) · 120 reviews</span>
          </div>

          <div className="text-4xl font-bold gradient-text mb-6">
            ${Number(product.price).toFixed(2)}
          </div>

          {product.description && (
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.description}
            </p>
          )}

          {/* Stock Info */}
          <div className="flex items-center gap-3 mb-8">
            <div className={`w-3 h-3 rounded-full ${product.stockQuantity > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
            <span className={`text-sm font-medium ${product.stockQuantity > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}
            </span>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            {product.stockQuantity > 0 && (
              <>
                {inCart ? (
                  <div className="flex items-center">
                    <div className="flex items-center gap-3 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl px-2 py-2 shadow-xl">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleDecrement}
                        className="w-11 h-11 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-all"
                      >
                        <HiMinus className="w-5 h-5" />
                      </motion.button>
                      <span className="text-white font-bold text-xl min-w-[32px] text-center">
                        {quantity}
                      </span>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={handleIncrement}
                        className="w-11 h-11 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-all"
                      >
                        <HiPlus className="w-5 h-5" />
                      </motion.button>
                    </div>
                    <Link
                      to="/cart"
                      className="ml-4 btn-secondary flex items-center gap-2"
                    >
                      <HiShoppingCart className="w-5 h-5" />
                      Go to Cart
                    </Link>
                  </div>
                ) : (
                  <motion.button
                    onClick={handleAddToCart}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary text-lg flex items-center gap-3 justify-center"
                  >
                    <HiShoppingCart className="w-6 h-6" />
                    Add to Cart
                  </motion.button>
                )}
              </>
            )}

            <motion.button
              onClick={handleWishlist}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                inWishlist
                  ? 'bg-rose-100 text-rose-600 shadow-md'
                  : 'bg-white border-2 border-gray-200 text-gray-600 hover:border-rose-300 hover:text-rose-500 shadow-md'
              }`}
            >
              {inWishlist ? (
                <><HiHeart className="w-5 h-5" /> In Wishlist</>
              ) : (
                <><HiOutlineHeart className="w-5 h-5" /> Add to Wishlist</>
              )}
            </motion.button>
          </div>

          {/* Features */}
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: '🌿', title: 'Fresh Guarantee', desc: '7-day freshness' },
              { icon: '🎁', title: 'Gift Wrapping', desc: 'Available for free' },
              { icon: '💜', title: 'Made with Love', desc: 'Handcrafted bouquets' },
            ].map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-4 flex items-start gap-3"
              >
                <span className="text-2xl">{feat.icon}</span>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{feat.title}</p>
                  <p className="text-gray-500 text-xs">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
