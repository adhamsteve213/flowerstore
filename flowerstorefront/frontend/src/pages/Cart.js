import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPlus, HiMinus, HiTrash, HiShoppingCart, HiArrowRight } from 'react-icons/hi';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../api';

const Cart = () => {
  const { cart, loading, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const deliveryFee = 10.0;
  const serviceFee = 2.5;
  const total = totalPrice + deliveryFee + serviceFee;

  if (loading) {
    return (
      <div className="page-container flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="page-container flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring' }}
          className="text-8xl mb-6"
        >
          🛒
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Add some beautiful flowers to get started</p>
        <Link to="/flowers" className="btn-primary flex items-center gap-2">
          Browse Flowers <HiArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-8">
          <h1 className="section-title mb-0">
            Shopping <span className="gradient-text">Cart</span>
          </h1>
          <button
            onClick={clearCart}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium transition-colors"
          >
            <HiTrash className="w-4 h-4" /> Clear All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cart.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, height: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-3d p-4 flex gap-4"
                >
                  {/* Image */}
                  <Link to={`/flowers/${item.productId}`} className="shrink-0">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-rose-50">
                      <img
                        src={getImageUrl(item.productId)}
                        alt={item.productName}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <Link to={`/flowers/${item.productId}`}>
                      <h3 className="font-semibold text-gray-800 hover:text-rose-500 transition-colors truncate">
                        {item.productName}
                      </h3>
                    </Link>
                    <p className="text-rose-500 font-bold mt-1">${Number(item.productPrice).toFixed(2)}</p>
                    <p className="text-gray-500 text-sm mt-0.5">
                      Subtotal: <span className="font-semibold text-gray-700">${Number(item.subtotal).toFixed(2)}</span>
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <HiTrash className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-1 py-1">
                      <button
                        onClick={() =>
                          item.quantity <= 1
                            ? removeItem(item.id)
                            : updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors"
                      >
                        <HiMinus className="w-4 h-4 text-gray-600" />
                      </button>
                      <span className="font-bold text-gray-800 min-w-[24px] text-center text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors"
                      >
                        <HiPlus className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card-3d p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-800 mb-5">Order Summary</h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span className="font-semibold">${serviceFee.toFixed(2)}</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex justify-between text-lg font-bold text-gray-800">
                  <span>Total</span>
                  <span className="gradient-text">${total.toFixed(2)}</span>
                </div>
              </div>

              <motion.button
                onClick={() => navigate('/checkout')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full btn-primary text-lg mt-6 flex items-center justify-center gap-2"
              >
                Proceed to Checkout <HiArrowRight className="w-5 h-5" />
              </motion.button>

              <Link
                to="/flowers"
                className="block text-center mt-4 text-sm text-gray-500 hover:text-rose-500 font-medium transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Cart;
