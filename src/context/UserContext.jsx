import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { wishlistService } from '../services/wishlistService';
import { useAuth } from './AuthContext';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [savedStories, setSavedStories] = useState([]);
  const [loading, setLoading] = useState(false);

  const syncBackendWishlist = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setLoading(true);
      const res = await wishlistService.getWishlist();
      if (res?.status === 'success' && res.data) {
        const items = res.data.map((item) => {
          const prod = item.product || {};
          return {
            id: item.product_id,
            productId: item.product_id,
            wishlistId: item.id,
            title: prod.title || '',
            price: prod.price || 0,
            district: prod.district || '',
            short_description: prod.short_description || '',
            image: prod.gallery?.[0]?.image_url || '/placeholder.jpg',
            gallery: prod.gallery || [],
            category: prod.category?.name || '',
            product: prod,
          };
        });
        setWishlist(items);
      }
    } catch (err) {
      console.warn('[UserContext] Failed to fetch wishlist from backend:', err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      syncBackendWishlist();
    } else {
      setWishlist([]);
    }
  }, [isAuthenticated, syncBackendWishlist]);

  const toggleWishlist = async (product) => {
    const pId = product.id || product.productId;
    if (isAuthenticated && pId) {
      const alreadyInWishlist = isWishlisted(pId);
      try {
        setLoading(true);
        if (alreadyInWishlist) {
          await wishlistService.removeFromWishlist(pId);
        } else {
          await wishlistService.addToWishlist(pId);
        }
        await syncBackendWishlist();
      } catch (err) {
        console.error('[UserContext] Toggle wishlist error:', err);
        throw err;
      } finally {
        setLoading(false);
      }
    } else {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.id === product.id || item.productId === product.id);
        if (exists) {
          return prev.filter((item) => item.id !== product.id && item.productId !== product.id);
        }
        return [...prev, product];
      });
    }
  };

  const isWishlisted = (productId) => {
    return wishlist.some((item) => item.id === productId || item.productId === productId);
  };

  const toggleSaveStory = (story) => {
    setSavedStories((prev) => {
      const exists = prev.some((item) => item.id === story.id);
      if (exists) {
        return prev.filter((item) => item.id !== story.id);
      }
      return [...prev, story];
    });
  };

  const value = {
    wishlist,
    savedStories,
    toggleWishlist,
    isWishlisted,
    toggleSaveStory,
    wishlistCount: wishlist.length,
    loading,
    syncBackendWishlist,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
