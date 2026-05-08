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
import { useMembership } from '@/context/MembershipContext';

export default function ProductCard({ id, name, price, image, category, isEarlyAccess }: ProductCardProps & { isEarlyAccess?: boolean }) {
  const { addToCart } = useCart();
  const { openDrawer } = useUI();
  const { isMember } = useMembership();
  const oldPrice = price * 1.4;

  const isLocked = isEarlyAccess && !isMember;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLocked) {
      window.location.href = '/members';
      return;
    }
    addToCart({ id, name, price, image, category, description: '' });
    openDrawer('cart');
  };

  return (
    <div className={`${styles.card} ${isLocked ? styles.locked : ''}`}>
      <div className={styles.imageContainer}>
        <Link href={isLocked ? '/members' : `/product/${id}`} className={styles.imageLink}>
          <Image 
            src={image} 
            alt={name} 
            fill 
            className={styles.image}
            sizes="(max-width: 768px) 50vw, 33vw"
          />
          {isLocked && (
            <div className={styles.lockOverlay}>
              <div className={styles.lockIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <span>MEMBERS ONLY</span>
            </div>
          )}
        </Link>
        {!isLocked && (
          <button className={styles.quickAdd} onClick={handleAddToCart}>
            ADD TO CART
          </button>
        )}
        {isLocked && (
          <Link href="/members" className={styles.quickAdd}>
            JOIN TO UNLOCK
          </Link>
        )}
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
