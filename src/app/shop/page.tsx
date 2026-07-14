"use client";

import { use } from 'react';
import { useProducts } from '@/context/ProductContext';
import styles from './shop.module.css';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = use(searchParams);
  const { products } = useProducts();

  const filteredProducts = category && category !== 'All'
    ? products.filter(p => p.category === category)
    : products;

  // Dynamically generate category pills from all available categories in the products list
  const uniqueCategories = Array.from(new Set(products.map(p => p.category)));
  const categories = [
    { name: 'ALL PRODUCTS', slug: 'All' },
    ...uniqueCategories.map(cat => ({ name: cat.toUpperCase(), slug: cat }))
  ];

  return (
    <div className={styles.shopPage}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>GLINT ESSENTIALS</h1>
          
          <div className={styles.categoryPills}>
            {categories.map((cat) => (
              <Link 
                key={cat.slug} 
                href={`/shop?category=${cat.slug}`}
                className={`${styles.pill} ${category === cat.slug || (!category && cat.slug === 'All') ? styles.active : ''}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className={styles.toolbar}>
            <div className={styles.filterBtn}>
              <span>FILTER</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>
            </div>
            <div className={styles.sortBy}>
              <span>SORT BY</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
          </div>
        </header>

        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  );
}
