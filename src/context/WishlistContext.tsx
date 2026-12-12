"use client";

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (id: string) => void;
  clearWishlist: () => void;
  isInWishlist: (id: string) => boolean;
  wishlistCount: number;
  isMounted: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const isMounted = useIsMounted();
  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem('glint_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'glint_wishlist') {
        try {
          const saved = localStorage.getItem('glint_wishlist');
          if (saved) setWishlist(JSON.parse(saved));
        } catch {}
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem('glint_wishlist', JSON.stringify(wishlist));
  }, [wishlist, isMounted]);

  const addToWishlist = (id: string) => {
    if (!wishlist.includes(id)) {
      setWishlist(prev => [...prev, id]);
    }
  };

  const removeFromWishlist = (id: string) => {
    setWishlist(prev => prev.filter(wishId => wishId !== id));
  };

  const toggleWishlist = (id: string) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(wishId => wishId !== id) : [...prev, id]
    );
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem('glint_wishlist');
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  return (
    <WishlistContext.Provider value={{ 
      wishlist, 
      addToWishlist, 
      removeFromWishlist, 
      toggleWishlist,
      clearWishlist,
      isInWishlist, 
      wishlistCount: wishlist.length,
      isMounted
    }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}
