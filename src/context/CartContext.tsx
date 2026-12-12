"use client";

import React, { createContext, useContext, useState, useEffect, useSyncExternalStore } from 'react';
import { Product } from '@/data/products';

export interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
  subtotal: number;
  wheelDiscount: number;
  applyWheelDiscount: (discount: number) => void;
  discountEligibleProductIds: string[];
  toggleProductDiscountEligibility: (productId: string) => void;
  discountedAmount: number;
  finalTotal: number;
  totalQuantity: number;
  isMounted: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const DEFAULT_ELIGIBLE_IDS: string[] = ['2']; // Classic Gold Cuban Chain

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function readStorage<T>(key: string, fallback: T, parse = true): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return parse ? (JSON.parse(raw) as T) : (raw as unknown as T);
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const isMounted = useIsMounted();
  const [items, setItems] = useState<CartItem[]>(() => readStorage<CartItem[]>('glint_cart', []));
  const [wheelDiscount, setWheelDiscount] = useState<number>(() => {
    const discountRaw = readStorage<string>('glint_wheel_discount', '0', false);
    return Number(discountRaw) || 0;
  });
  const [discountEligibleProductIds, setDiscountEligibleProductIds] = useState<string[]>(() => 
    readStorage<string[]>('glint_discount_product_ids', DEFAULT_ELIGIBLE_IDS)
  );

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'glint_cart') {
        setItems(readStorage<CartItem[]>('glint_cart', []));
      } else if (e.key === 'glint_wheel_discount') {
        const discountRaw = readStorage<string>('glint_wheel_discount', '0', false);
        setWheelDiscount(Number(discountRaw) || 0);
      } else if (e.key === 'glint_discount_product_ids') {
        setDiscountEligibleProductIds(readStorage<string[]>('glint_discount_product_ids', DEFAULT_ELIGIBLE_IDS));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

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

  const addToCart = (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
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

  const isInCart = (productId: string) => {
    return items.some((item) => item.id === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  const applyWheelDiscount = (discount: number) => {
    setWheelDiscount(discount);
  };

  const toggleProductDiscountEligibility = (productId: string) => {
    setDiscountEligibleProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);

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
        isInCart,
        getItemQuantity,
        subtotal,
        wheelDiscount,
        applyWheelDiscount,
        discountEligibleProductIds,
        toggleProductDiscountEligibility,
        discountedAmount,
        finalTotal,
        totalQuantity,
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
