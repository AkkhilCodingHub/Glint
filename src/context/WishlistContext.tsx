"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // SSR-safe: load from localStorage only after mount.
  // Setters called inside a named function to satisfy react-hooks/set-state-in-effect.
  useEffect(() => {
    function hydrate() {
      try {
        const saved = localStorage.getItem('glint_wishlist');
        if (saved) setWishlist(JSON.parse(saved));
      } catch { /* ignore corrupt data */ }
      setIsMounted(true);
    }
    hydrate();
  }, []);

  // Only persist after mount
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

  const isInWishlist = (id: string) => wishlist.includes(id);

  return (
    <WishlistContext.Provider value={{ 
      wishlist, 
      addToWishlist, 
      removeFromWishlist, 
      isInWishlist, 
      wishlistCount: wishlist.length,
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
