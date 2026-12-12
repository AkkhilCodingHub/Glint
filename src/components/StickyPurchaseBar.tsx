"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './StickyPurchaseBar.module.css';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { Product } from '@/data/products';
import LiquidGlassSurface from './LiquidGlassSurface';

interface StickyPurchaseBarProps {
  name: string;
  price: number;
  image: string;
  product?: Product;
}

export default function StickyPurchaseBar({ name, price, image, product }: StickyPurchaseBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart } = useCart();
  const { openDrawer } = useUI();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      openDrawer('cart');
    }
  };

  if (!isVisible) return null;

  return (
    <div className={styles.stickyBar}>
      <div className="container">
        <LiquidGlassSurface
          fullWidth
          cornerRadius={999}
          padding="10px 20px"
          displacementScale={45}
          blurAmount={0.09}
          saturation={145}
          elasticity={0.05}
          overLight={true}
          className={styles.glassBar}
        >
          <div className={styles.content}>
            <div className={styles.productInfo}>
              <div className={styles.imageWrapper}>
                <Image src={image} alt={name} fill sizes="60px" className={styles.image} />
              </div>
              <div className={styles.text}>
                <h3 className={styles.name}>{name}</h3>
                <span className={styles.price}>Rs. {price.toLocaleString()}</span>
              </div>
            </div>
            <button
              className={styles.addBtn}
              onClick={handleAddToCart}
              disabled={!product}
            >
              ADD TO CART
            </button>
          </div>
        </LiquidGlassSurface>
      </div>
    </div>
  );
}
