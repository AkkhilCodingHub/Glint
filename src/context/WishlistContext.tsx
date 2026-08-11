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

  useEffect(() => {
    function hydrate() {
      try {
        const saved = localStorage.getItem('glint_wishlist');
        if (saved) setWishlist(JSON.parse(saved));
      } catch {  }
      setIsMounted(true);
    }
    hydrate();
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
