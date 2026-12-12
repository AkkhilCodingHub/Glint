"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { Product } from '@/data/products';

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  updateProductCategory: (id: string, category: string) => Promise<void>;
  refreshProducts: () => Promise<void>;
  isMounted: boolean;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const isMounted = useIsMounted();
  const [products, setProducts] = useState<Product[]>([]);

  const refreshProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (err) {
      console.error('Failed to load products from database:', err);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/products')
      .then(res => res.ok ? res.json() : [])
      .then((data: Product[]) => {
        if (active && Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(err => console.error('Failed to load products:', err));

    const handleUpdate = () => {
      refreshProducts();
    };

    window.addEventListener('glint_products_updated', handleUpdate);
    return () => {
      active = false;
      window.removeEventListener('glint_products_updated', handleUpdate);
    };
  }, [refreshProducts]);

  const addProduct = async (newProduct: Omit<Product, 'id'>) => {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      });
      if (res.ok) {
        const data = await res.json();
        const product: Product = {
          ...newProduct,
          id: data.id,
        };
        setProducts(prev => [product, ...prev]);
        window.dispatchEvent(new Event('glint_products_updated'));
      }
    } catch (err) {
      console.error('Failed to add product to database:', err);
    }
  };

  const removeProduct = async (id: string) => {
    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
        window.dispatchEvent(new Event('glint_products_updated'));
      }
    } catch (err) {
      console.error('Failed to remove product from database:', err);
    }
  };

  const updateProductCategory = async (id: string, category: string) => {
    try {
      const res = await fetch('/api/products', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, category }),
      });
      if (res.ok) {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, category } : p));
        window.dispatchEvent(new Event('glint_products_updated'));
      }
    } catch (err) {
      console.error('Failed to update product category in database:', err);
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, removeProduct, updateProductCategory, refreshProducts, isMounted }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
