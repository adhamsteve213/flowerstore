import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { wishlistAPI } from '../api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const WishlistContext = createContext(null);

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState(null);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist(null);
      setWishlistIds(new Set());
      return;
    }
    try {
      setLoading(true);
      const { data } = await wishlistAPI.get();
      setWishlist(data);
      const ids = new Set(data.items?.map((item) => item.productId));
      setWishlistIds(ids);
    } catch {
      // Wishlist might not exist
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleWishlist = async (productId) => {
    try {
      if (wishlistIds.has(productId)) {
        const item = wishlist?.items?.find((i) => i.productId === productId);
        if (item) {
          const { data } = await wishlistAPI.removeItem(item.id);
          setWishlist(data);
          const ids = new Set(data.items?.map((i) => i.productId));
          setWishlistIds(ids);
          toast.success('Removed from wishlist');
        }
      } else {
        const { data } = await wishlistAPI.addItem(productId);
        setWishlist(data);
        const ids = new Set(data.items?.map((i) => i.productId));
        setWishlistIds(ids);
        toast.success('Added to wishlist!');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update wishlist');
    }
  };

  const removeFromWishlist = async (itemId) => {
    try {
      const { data } = await wishlistAPI.removeItem(itemId);
      setWishlist(data);
      const ids = new Set(data.items?.map((i) => i.productId));
      setWishlistIds(ids);
      toast.success('Removed from wishlist');
    } catch (err) {
      toast.error('Failed to remove from wishlist');
    }
  };

  const isInWishlist = (productId) => wishlistIds.has(productId);
  const totalWishlistItems = wishlist?.items?.length || 0;

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        totalWishlistItems,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
