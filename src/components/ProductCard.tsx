"use client";

import Image from 'next/image';
import Link from 'next/link';
import styles from './ProductCard.module.css';

import { Product } from '@/data/products';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: Product['category'];
}

import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const { addToCart } = useCart();
  const { openDrawer } = useUI();
  const oldPrice = price * 1.4;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ id, name, price, image, category, description: '' }); // description placeholder
    openDrawer('cart');
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <Link href={`/product/${id}`} className={styles.imageLink}>
          <Image 
            src={image} 
            alt={name} 
            fill 
            className={styles.image}
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </Link>
        <button className={styles.quickAdd} onClick={handleAddToCart}>
          ADD TO CART
        </button>
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.priceRow}>
          <span className={styles.price}>Rs. {price.toLocaleString()}</span>
          <span className={styles.oldPrice}>Rs. {oldPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
