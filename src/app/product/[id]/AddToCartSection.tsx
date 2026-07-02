"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { Product } from '@/data/products';
import styles from './product.module.css';

interface AddToCartSectionProps {
  product: Product;
}

export default function AddToCartSection({ product }: AddToCartSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { openDrawer } = useUI();

  const handleAddToCart = () => {
    // Add once, then update quantity if > 1
    addToCart(product);
    if (quantity > 1) {
      // addToCart always increments by 1, so call multiple times
      for (let i = 1; i < quantity; i++) {
        addToCart(product);
      }
    }
    openDrawer('cart');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Give cart a tick to update, then navigate
    setTimeout(() => {
      window.location.href = '/checkout';
    }, 100);
  };

  return (
    <div className={styles.purchaseBox}>
      <div className={styles.selector}>
        <label>QUANTITY</label>
        <div className={styles.quantityControl}>
          <button
            className={styles.qtyBtn}
            onClick={() => setQuantity(q => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className={styles.qtyVal}>{quantity}</span>
          <button
            className={styles.qtyBtn}
            onClick={() => setQuantity(q => q + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
      <button className={styles.mainAddBtn} onClick={handleAddToCart}>
        ADD TO CART
      </button>
      <button className={styles.buyNow} onClick={handleBuyNow}>
        BUY IT NOW
      </button>
    </div>
  );
}
