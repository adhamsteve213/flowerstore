import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiHeart, HiOutlineHeart, HiPlus, HiMinus, HiShoppingCart } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { getImageUrl } from '../../api';

const ProductCard = ({ product, index = 0 }) => {
  const { isAuthenticated } = useAuth();
  const { isInCart, getQuantity, getItemId, addToCart, updateQuantity, removeItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const inCart = isInCart(product.id);
  const quantity = getQuantity(product.id);
  const itemId = getItemId(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    await addToCart(product.id, 1);
  };

  const handleIncrement = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (itemId) await updateQuantity(itemId, quantity + 1);
  };

  const handleDecrement = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (quantity <= 1) {
      if (itemId) await removeItem(itemId);
    } else {
      if (itemId) await updateQuantity(itemId, quantity - 1);
    }
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    await toggleWishlist(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="perspective-1000"
    >
      <motion.div
        animate={{
          rotateX: isHovered ? 2 : 0,
          rotateY: isHovered ? -3 : 0,
          translateY: isHovered ? -10 : 0,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="card-3d group relative"
      >
        <Link to={`/flowers/${product.id}`}>
          {/* Image */}
          <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-rose-50 to-pink-50">
            {!imgLoaded && (
              <div className="absolute inset-0 shimmer-bg bg-gray-200" />
            )}
            <motion.img
              src={getImageUrl(product.id)}
              alt={product.name}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-transform duration-700 ${
                isHovered ? 'scale-110' : 'scale-100'
              } ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            />

            {/* Wishlist Button */}
            <motion.button
              onClick={handleWishlist}
              whileTap={{ scale: 0.8 }}
              className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-10"
            >
              {inWishlist ? (
                <HiHeart className="w-5 h-5 text-rose-500" />
              ) : (
                <HiOutlineHeart className="w-5 h-5 text-gray-400 hover:text-rose-500 transition-colors" />
              )}
            </motion.button>

            {/* Category Badge */}
            {product.category && (
              <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-600 shadow">
                {product.category}
              </div>
            )}

            {/* Out of Stock Overlay */}
            {product.stockQuantity <= 0 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="bg-white/90 text-gray-800 px-4 py-2 rounded-full font-semibold text-sm">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-800 text-lg mb-1 line-clamp-1 group-hover:text-rose-600 transition-colors">
              {product.name}
            </h3>
            {product.description && (
              <p className="text-gray-500 text-sm line-clamp-2 mb-3">{product.description}</p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold gradient-text">${Number(product.price).toFixed(2)}</span>

              {/* Cart Button */}
              {product.stockQuantity > 0 && (
                <div onClick={(e) => e.preventDefault()}>
                  {inCart ? (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl px-1 py-1 shadow-lg"
                    >
                      <button
                        onClick={handleDecrement}
                        className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-all"
                      >
                        <HiMinus className="w-4 h-4" />
                      </button>
                      <span className="text-white font-bold text-sm min-w-[24px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={handleIncrement}
                        className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center text-white transition-all"
                      >
                        <HiPlus className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.button
                      onClick={handleAddToCart}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2.5 rounded-2xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                      <HiShoppingCart className="w-4 h-4" />
                      Add
                    </motion.button>
                  )}
                </div>
              )}
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default ProductCard;
