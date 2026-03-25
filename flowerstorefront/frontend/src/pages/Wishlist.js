import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiHeart, HiTrash, HiShoppingCart, HiPlus, HiMinus } from 'react-icons/hi';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { isInCart, getQuantity, getItemId, addToCart, updateQuantity, removeItem: removeCartItem } = useCart();
  const items = wishlist?.items || [];

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">
          My <span className="gradient-text">Wishlist</span>
          {items.length > 0 && (
            <span className="text-lg text-gray-400 font-normal ml-3">({items.length} items)</span>
          )}
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <HiHeart className="w-24 h-24 text-gray-200 mx-auto mb-4" />
            </motion.div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6">Save your favorite flowers by tapping the heart icon</p>
            <Link to="/flowers" className="btn-primary">Browse Flowers</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {items.map((item, i) => {
                const inCart = isInCart(item.productId);
                const quantity = getQuantity(item.productId);
                const cartItemId = getItemId(item.productId);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="card-3d group"
                  >
                    <Link to={`/flowers/${item.productId}`}>
                      <div className="relative aspect-square bg-rose-50 overflow-hidden">
                        <img
                          src={getImageUrl(item.productId)}
                          alt={item.productName}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeFromWishlist(item.id);
                          }}
                          className="absolute top-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-red-50 transition-all"
                        >
                          <HiTrash className="w-5 h-5 text-red-400 hover:text-red-500" />
                        </button>
                        {item.category && (
                          <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-600">
                            {item.category}
                          </div>
                        )}
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="bg-white/90 text-gray-800 px-4 py-2 rounded-full font-semibold text-sm">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className="p-4">
                      <Link to={`/flowers/${item.productId}`}>
                        <h3 className="font-semibold text-gray-800 mb-1 hover:text-rose-500 transition-colors truncate">
                          {item.productName}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold gradient-text">${Number(item.productPrice).toFixed(2)}</span>

                        {item.inStock !== false && (
                          <div onClick={(e) => e.preventDefault()}>
                            {inCart ? (
                              <div className="flex items-center gap-1 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl px-1 py-1">
                                <button
                                  onClick={() => quantity <= 1 ? removeCartItem(cartItemId) : updateQuantity(cartItemId, quantity - 1)}
                                  className="w-7 h-7 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white"
                                >
                                  <HiMinus className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-white font-bold text-sm min-w-[20px] text-center">{quantity}</span>
                                <button
                                  onClick={() => updateQuantity(cartItemId, quantity + 1)}
                                  className="w-7 h-7 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white"
                                >
                                  <HiPlus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(item.productId, 1)}
                                className="flex items-center gap-1.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white px-3 py-2 rounded-xl text-sm font-semibold shadow-lg hover:shadow-xl transition-all"
                              >
                                <HiShoppingCart className="w-4 h-4" /> Add
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Wishlist;
