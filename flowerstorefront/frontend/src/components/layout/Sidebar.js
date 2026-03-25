import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiOutlineHome,
  HiOutlineSparkles,
  HiOutlineShoppingCart,
  HiOutlineClipboardList,
  HiOutlineHeart,
  HiOutlineCog,
  HiOutlineUsers,
  HiOutlineX,
} from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { HiOutlineLogin } from 'react-icons/hi';

const sidebarVariants = {
  open: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
  closed: { x: '-100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

const overlayVariants = {
  open: { opacity: 1, transition: { duration: 0.3 } },
  closed: { opacity: 0, transition: { duration: 0.3 } },
};

const itemVariants = {
  open: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, type: 'spring', stiffness: 300, damping: 25 },
  }),
  closed: { opacity: 0, x: -30 },
};

const Sidebar = ({ isOpen, onClose }) => {
  const { isAuthenticated, isAdmin, openAuthModal } = useAuth();
  const { totalItems } = useCart();
  const { totalWishlistItems } = useWishlist();

  const mainLinks = [
    { to: '/', icon: HiOutlineHome, label: 'Home' },
    { to: '/flowers', icon: HiOutlineSparkles, label: 'Flowers' },
  ];

  const authLinks = [
    { to: '/cart', icon: HiOutlineShoppingCart, label: 'Cart', badge: totalItems },
    { to: '/orders', icon: HiOutlineClipboardList, label: 'Orders' },
    { to: '/wishlist', icon: HiOutlineHeart, label: 'Wishlist', badge: totalWishlistItems },
  ];

  const adminLinks = [
    { to: '/admin', icon: HiOutlineCog, label: 'Dashboard' },
    { to: '/admin/products', icon: HiOutlineSparkles, label: 'Manage Products' },
    { to: '/admin/orders', icon: HiOutlineClipboardList, label: 'Manage Orders' },
    { to: '/admin/users', icon: HiOutlineUsers, label: 'Manage Users' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Sidebar Panel */}
          <motion.aside
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className="fixed top-0 left-0 h-full w-72 bg-white/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-lg">🌸</span>
                </div>
                <span className="text-lg font-bold gradient-text" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Bloom & Petal
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-rose-50 transition-colors"
              >
                <HiOutlineX className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
              {/* Main */}
              <p className="px-3 pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Menu</p>
              {mainLinks.map((link, i) => (
                <motion.div key={link.to} custom={i} variants={itemVariants} initial="closed" animate="open">
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => onClose()}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                        isActive
                          ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-600 hover:bg-rose-50 hover:text-rose-600'
                      }`
                    }
                  >
                    <link.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              {/* Authenticated Links */}
              {isAuthenticated && (
                <>
                  <p className="px-3 pt-5 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Shopping</p>
                  {authLinks.map((link, i) => (
                    <motion.div key={link.to} custom={i + mainLinks.length} variants={itemVariants} initial="closed" animate="open">
                      <NavLink
                        to={link.to}
                        onClick={() => onClose()}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                            isActive
                              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg'
                              : 'text-gray-600 hover:bg-rose-50 hover:text-rose-600'
                          }`
                        }
                      >
                        <div className="flex items-center gap-3">
                          <link.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                          {link.label}
                        </div>
                        {link.badge > 0 && (
                          <span className="min-w-[20px] h-5 bg-white/20 backdrop-blur-sm rounded-full text-xs flex items-center justify-center px-1.5 font-bold">
                            {link.badge}
                          </span>
                        )}
                      </NavLink>
                    </motion.div>
                  ))}
                </>
              )}

              {/* Admin Links */}
              {isAdmin && (
                <>
                  <p className="px-3 pt-5 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Admin</p>
                  {adminLinks.map((link, i) => (
                    <motion.div key={link.to} custom={i + mainLinks.length + authLinks.length} variants={itemVariants} initial="closed" animate="open">
                      <NavLink
                        to={link.to}
                        end={link.to === '/admin'}
                        onClick={() => onClose()}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                            isActive
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                              : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                          }`
                        }
                      >
                        <link.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                        {link.label}
                      </NavLink>
                    </motion.div>
                  ))}
                </>
              )}
            </nav>

            {/* Login Button for non-authenticated */}
            {!isAuthenticated && (
              <div className="px-3 pb-2">
                <p className="px-3 pt-5 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Account</p>
                <motion.div custom={mainLinks.length} variants={itemVariants} initial="closed" animate="open">
                  <button
                    onClick={() => { onClose(); openAuthModal(); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group
                      bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg hover:shadow-xl"
                  >
                    <HiOutlineLogin className="w-5 h-5 transition-transform group-hover:scale-110" />
                    Sign In / Sign Up
                  </button>
                </motion.div>
              </div>
            )}

            {/* Footer */}
            <div className="p-4 border-t border-gray-100">
              <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl p-4 text-center">
                <p className="text-xs text-gray-500">🌸 Bloom & Petal</p>
                <p className="text-xs text-gray-400 mt-1">Luxury Flower Store</p>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
