import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSearch, HiOutlineShoppingCart, HiOutlineHeart, HiOutlineUser, HiOutlineLogout, HiOutlineCog } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const { user, isAuthenticated, isAdmin, logout, openAuthModal } = useAuth();
  const { totalItems } = useCart();
  const { totalWishlistItems } = useWishlist();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/flowers?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-50 glass shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Hamburger Menu */}
          <button
            onClick={toggleSidebar}
            className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-rose-50 transition-colors duration-300 group"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isSidebarOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-gray-700 group-hover:bg-rose-500 transition-colors rounded-full block"
            />
            <motion.span
              animate={isSidebarOpen ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
              className="w-6 h-0.5 bg-gray-700 group-hover:bg-rose-500 transition-colors rounded-full block"
            />
            <motion.span
              animate={isSidebarOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-gray-700 group-hover:bg-rose-500 transition-colors rounded-full block"
            />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg"
            >
              <span className="text-white text-xl">🌸</span>
            </motion.div>
            <span className="text-xl font-bold gradient-text hidden sm:block" style={{ fontFamily: "'Playfair Display', serif" }}>
              Bloom & Petal
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <AnimatePresence>
                {searchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 250, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSearch}
                    className="absolute right-0 top-1/2 -translate-y-1/2 overflow-hidden"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search flowers..."
                      autoFocus
                      className="w-full pl-4 pr-10 py-2 bg-white border-2 border-rose-200 rounded-2xl text-sm
                        focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none transition-all"
                    />
                  </motion.form>
                )}
              </AnimatePresence>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-rose-50 transition-colors relative z-10"
              >
                <HiOutlineSearch className="w-5 h-5 text-gray-600 hover:text-rose-500 transition-colors" />
              </button>
            </div>

            {isAuthenticated && (
              <>
                {/* Wishlist */}
                <Link to="/wishlist" className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-rose-50 transition-colors">
                  <HiOutlineHeart className="w-5 h-5 text-gray-600 hover:text-rose-500 transition-colors" />
                  {totalWishlistItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                    >
                      {totalWishlistItems}
                    </motion.span>
                  )}
                </Link>

                {/* Cart */}
                <Link to="/cart" className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-rose-50 transition-colors">
                  <HiOutlineShoppingCart className="w-5 h-5 text-gray-600 hover:text-rose-500 transition-colors" />
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-emerald-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </Link>
              </>
            )}

            {/* Profile / Auth */}
            {isAuthenticated ? (
              <div ref={profileRef} className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md hover:shadow-lg transition-all hover:scale-105"
                >
                  {(user?.fullName || user?.username || 'U')[0].toUpperCase()}
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-rose-50 to-pink-50">
                        <p className="font-semibold text-gray-800 text-sm">{user?.fullName || user?.username}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                        {isAdmin && (
                          <span className="inline-block mt-1 text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full">Admin</span>
                        )}
                      </div>
                      <div className="py-1">
                        {isAdmin && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-rose-50 transition-colors"
                          >
                            <HiOutlineCog className="w-4 h-4" /> Admin Dashboard
                          </Link>
                        )}
                        <Link
                          to="/orders"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-rose-50 transition-colors"
                        >
                          <HiOutlineUser className="w-4 h-4" /> My Orders
                        </Link>
                        <button
                          onClick={() => { logout(); setProfileOpen(false); }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <HiOutlineLogout className="w-4 h-4" /> Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={openAuthModal}
                className="btn-primary text-sm !px-4 !py-2"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
