"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './StickyPurchaseBar.module.css';

interface StickyPurchaseBarProps {
  name: string;
  price: number;
  image: string;
}

export default function StickyPurchaseBar({ name, price, image }: StickyPurchaseBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show bar after scrolling 600px
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={styles.stickyBar}>
      <div className="container">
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
          <button className={styles.addBtn}>ADD TO CART</button>
        </div>
      </div>
    </div>
  );
}
