"use client";

import { use } from 'react';
import { useProducts } from '@/context/ProductContext';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import styles from './product.module.css';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import StickyPurchaseBar from '@/components/StickyPurchaseBar';
import AddToCartSection from './AddToCartSection';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const { products, isMounted } = useProducts();
  const product = products.find(p => p.id === id);

  if (isMounted && !product) {
    notFound();
  }

  if (!product) {
    return <div className="container" style={{ padding: '80px 24px', textAlign: 'center', color: '#888' }}>Loading product details...</div>;
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles.productPage}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <Link href="/">HOME</Link> / <Link href="/shop">SHOP</Link> / <span>{product.name}</span>
        </div>

        <div className={styles.layout}>
          {}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.image}
                priority
              />
            </div>
          </div>

          {}
          <div className={styles.details}>
            <div className={styles.header}>
              <h1 className={styles.name}>{product.name}</h1>
              <div className={styles.priceRow}>
                <span className={styles.price}>Rs. {product.price.toLocaleString()}</span>
                <span className={styles.oldPrice}>Rs. {(product.price * 1.4).toLocaleString()}</span>
              </div>
              <p className={styles.taxInfo}>Tax included. Shipping calculated at checkout.</p>
            </div>

            <AddToCartSection product={product} />

            <div className={styles.accordions}>
              <details className={styles.accordion} open>
                <summary>ABOUT THIS ITEM</summary>
                <div className={styles.accordionContent}>
                  <p>{product.description}</p>
                </div>
              </details>
              <details className={styles.accordion}>
                <summary>SPECIFICATIONS</summary>
                <div className={styles.accordionContent}>
                  <ul className={styles.detailsList}>
                    {product.details?.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </details>
              <details className={styles.accordion}>
                <summary>EXCHANGE & RETURN POLICY</summary>
                <div className={styles.accordionContent}>
                  <p>7-day hassle-free returns. Free express shipping all over India.</p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {}
        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>COMPLETE THE LOOK</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(p => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </section>
        )}
      </div>
      
      <StickyPurchaseBar 
        name={product.name} 
        price={product.price} 
        image={product.image}
        product={product}
      />
    </div>
  );
}
