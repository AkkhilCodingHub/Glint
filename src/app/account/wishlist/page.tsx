"use client";

import { useWishlist } from '@/context/WishlistContext';
import { useProducts } from '@/context/ProductContext';
import ProductCard from '@/components/ProductCard';
import styles from '../account.module.css';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const { products } = useProducts();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className={styles.container}>
      <div className="container">
        <header className={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link href="/account" className={styles.backLink}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            </Link>
            <h1 className={styles.title}>MY WISHLIST</h1>
          </div>
        </header>

        {wishlistedProducts.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
            gap: '30px',
            marginTop: '40px' 
          }}>
            {wishlistedProducts.map((product) => (
              <ProductCard 
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                category={product.category}
                isEarlyAccess={product.isEarlyAccess}
              />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{ marginBottom: '20px', opacity: 0.3 }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </div>
            <h2 style={{ fontFamily: 'var(--font-condensed)', fontSize: '24px', letterSpacing: '1px' }}>YOUR WISHLIST IS EMPTY</h2>
            <p style={{ margin: '20px 0 30px', opacity: 0.6 }}>Add items that you love to your wishlist and they will appear here.</p>
            <Link href="/shop" style={{ backgroundColor: '#000', color: '#fff', padding: '16px 32px', fontWeight: 'bold', fontSize: '12px', letterSpacing: '2px' }}>
              START SHOPPING
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
