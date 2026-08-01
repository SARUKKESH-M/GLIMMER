import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { storage } from '../utils/storage';
import { HERITAGE_PACKAGING_COST } from '../config/constants';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState(() => storage.get('glimmer_cart', []));
  const [includeHeritagePackaging, setIncludeHeritagePackaging] = useState(false);
  const [loading, setLoading] = useState(false);

  const syncBackendCart = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const res = await cartService.getCart();
      if (res?.status === 'success' && res.data) {
        const backendItems = (res.data.items || []).map((item) => ({
          id: item.product_id,
          productId: item.product_id,
          cartItemId: item.id,
          title: item.product?.title || '',
          price: item.product?.price || 0,
          district: item.product?.district || '',
          quantity: item.quantity,
          image: item.product?.gallery?.[0]?.image_url || '/placeholder.jpg',
          stock: item.product?.stock || 99,
          product: item.product,
        }));
        setCartItems(backendItems);
      }
    } catch (err) {
      console.warn('[CartContext] Failed to fetch cart from backend:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      syncBackendCart();
    } else {
      setCartItems(storage.get('glimmer_cart', []));
    }
  }, [isAuthenticated, syncBackendCart]);

  useEffect(() => {
    if (!isAuthenticated) {
      storage.set('glimmer_cart', cartItems);
    }
  }, [cartItems, isAuthenticated]);

  const addToCart = async (product, quantity = 1) => {
    if (isAuthenticated) {
      try {
        setLoading(true);
        const res = await cartService.addToCart(product.id, quantity);
        if (res?.status === 'success') {
          await syncBackendCart();
        }
      } catch (err) {
        console.error('[CartContext] Add to cart error:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    } else {
      setCartItems((prevItems) => {
        const existingIndex = prevItems.findIndex((item) => item.id === product.id);
        if (existingIndex > -1) {
          const updated = [...prevItems];
          updated[existingIndex].quantity += quantity;
          return updated;
        }
        return [...prevItems, { ...product, quantity }];
      });
    }
  };

  const updateQuantity = async (productIdOrCartItemId, newQuantity) => {
    const item = cartItems.find(
      (i) => i.id === productIdOrCartItemId || i.productId === productIdOrCartItemId || i.cartItemId === productIdOrCartItemId
    );

    if (isAuthenticated && item?.cartItemId) {
      try {
        setLoading(true);
        const res = await cartService.updateCartItem(item.cartItemId, newQuantity);
        if (res?.status === 'success') {
          await syncBackendCart();
        }
      } catch (err) {
        console.error('[CartContext] Update quantity error:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    } else {
      if (newQuantity <= 0) {
        removeFromCart(productIdOrCartItemId);
        return;
      }
      setCartItems((prevItems) =>
        prevItems.map((i) =>
          i.id === productIdOrCartItemId || i.productId === productIdOrCartItemId
            ? { ...i, quantity: newQuantity }
            : i
        )
      );
    }
  };

  const removeFromCart = async (productIdOrCartItemId) => {
    const item = cartItems.find(
      (i) => i.id === productIdOrCartItemId || i.productId === productIdOrCartItemId || i.cartItemId === productIdOrCartItemId
    );

    if (isAuthenticated && item?.cartItemId) {
      try {
        setLoading(true);
        const res = await cartService.removeCartItem(item.cartItemId);
        if (res?.status === 'success') {
          await syncBackendCart();
        }
      } catch (err) {
        console.error('[CartContext] Remove item error:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    } else {
      setCartItems((prevItems) =>
        prevItems.filter(
          (i) => i.id !== productIdOrCartItemId && i.productId !== productIdOrCartItemId
        )
      );
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        setLoading(true);
        await cartService.clearCart();
        setCartItems([]);
      } catch (err) {
        console.error('[CartContext] Clear cart error:', err);
      } finally {
        setLoading(false);
      }
    } else {
      setCartItems([]);
    }
    setIncludeHeritagePackaging(false);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);
  const packagingCost = includeHeritagePackaging ? HERITAGE_PACKAGING_COST : 0;
  const totalAmount = subtotal + packagingCost;
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const value = {
    cartItems,
    includeHeritagePackaging,
    setIncludeHeritagePackaging,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    packagingCost,
    totalAmount,
    totalItemCount,
    loading,
    syncBackendCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
