"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/data/products';

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  wheelDiscount: number;
  applyWheelDiscount: (discount: number) => void;
  discountEligibleProductIds: string[];
  toggleProductDiscountEligibility: (productId: string) => void;
  discountedAmount: number;
  finalTotal: number;
  /** true once the client has mounted and hydrated from localStorage */
  isMounted: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// SSR-safe defaults — identical on server and client initial render.
const DEFAULT_ELIGIBLE_IDS: string[] = ['2']; // Classic Gold Cuban Chain

function readStorage<T>(key: string, fallback: T, parse = true): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return parse ? (JSON.parse(raw) as T) : (raw as unknown as T);
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isMounted, setIsMounted] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);
  const [wheelDiscount, setWheelDiscount] = useState<number>(0);
  const [discountEligibleProductIds, setDiscountEligibleProductIds] = useState<string[]>(DEFAULT_ELIGIBLE_IDS);

  // Load from localStorage AFTER mount so server and client initial renders match.
  // We call setters inside a named function to satisfy react-hooks/set-state-in-effect.
  useEffect(() => {
    function hydrate() {
      setItems(readStorage<CartItem[]>('glint_cart', []));
      setWheelDiscount(readStorage<number>('glint_wheel_discount', 0, false) as unknown as number);
      setDiscountEligibleProductIds(readStorage<string[]>('glint_discount_product_ids', DEFAULT_ELIGIBLE_IDS));
      setIsMounted(true);
    }
    hydrate();
  }, []);

  // Persist to localStorage only after mount
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem('glint_cart', JSON.stringify(items));
  }, [items, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem('glint_wheel_discount', String(wheelDiscount));
  }, [wheelDiscount, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem('glint_discount_product_ids', JSON.stringify(discountEligibleProductIds));
  }, [discountEligibleProductIds, isMounted]);

  const addToCart = (product: Product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('glint_cart');
  };

  const applyWheelDiscount = (discount: number) => {
    setWheelDiscount(discount);
  };

  const toggleProductDiscountEligibility = (productId: string) => {
    setDiscountEligibleProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const hasEligibleItem = items.some((item) => discountEligibleProductIds.includes(item.id));
  const discountedAmount = hasEligibleItem ? Math.min(wheelDiscount, subtotal) : 0;
  const finalTotal = Math.max(0, subtotal - discountedAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        subtotal,
        wheelDiscount,
        applyWheelDiscount,
        discountEligibleProductIds,
        toggleProductDiscountEligibility,
        discountedAmount,
        finalTotal,
        isMounted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
