import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI } from '../api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext(null);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cartQuantities, setCartQuantities] = useState({});

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      setCartQuantities({});
      return;
    }
    try {
      setLoading(true);
      const { data } = await cartAPI.get();
      setCart(data);
      const qMap = {};
      data.items?.forEach((item) => {
        qMap[item.productId] = { quantity: item.quantity, itemId: item.id };
      });
      setCartQuantities(qMap);
    } catch {
      // Cart might not exist yet
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, quantity = 1) => {
    try {
      const { data } = await cartAPI.addItem(productId, quantity);
      setCart(data);
      const qMap = {};
      data.items?.forEach((item) => {
        qMap[item.productId] = { quantity: item.quantity, itemId: item.id };
      });
      setCartQuantities(qMap);
      toast.success('Added to cart!');
      return data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add to cart');
      throw err;
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      if (quantity <= 0) {
        return removeItem(itemId);
      }
      const { data } = await cartAPI.updateItem(itemId, quantity);
      setCart(data);
      const qMap = {};
      data.items?.forEach((item) => {
        qMap[item.productId] = { quantity: item.quantity, itemId: item.id };
      });
      setCartQuantities(qMap);
      return data;
    } catch (err) {
      toast.error('Failed to update quantity');
      throw err;
    }
  };

  const removeItem = async (itemId) => {
    try {
      const { data } = await cartAPI.removeItem(itemId);
      setCart(data);
      const qMap = {};
      data.items?.forEach((item) => {
        qMap[item.productId] = { quantity: item.quantity, itemId: item.id };
      });
      setCartQuantities(qMap);
      toast.success('Removed from cart');
      return data;
    } catch (err) {
      toast.error('Failed to remove item');
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      await cartAPI.clear();
      setCart(null);
      setCartQuantities({});
    } catch (err) {
      toast.error('Failed to clear cart');
    }
  };

  const isInCart = (productId) => !!cartQuantities[productId];
  const getQuantity = (productId) => cartQuantities[productId]?.quantity || 0;
  const getItemId = (productId) => cartQuantities[productId]?.itemId;
  const totalItems = cart?.totalItems || 0;
  const totalPrice = cart?.totalPrice || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        fetchCart,
        isInCart,
        getQuantity,
        getItemId,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
