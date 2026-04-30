import styles from './shop.module.css';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import Link from 'next/link';

interface ShopPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  
  const filteredProducts = category && category !== 'All'
    ? products.filter(p => p.category === category)
    : products;

  const categories = ['All', 'Jewelry', 'Perfumes', 'Watches'];

  return (
    <div className={styles.shopPage}>
      <header className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>The Collection</h1>
          <p className={styles.subtitle}>Curated excellence for your lifestyle.</p>
        </div>
      </header>

      <div className={styles.content}>
        <div className="container">
          <div className={styles.filterBar}>
            {categories.map((cat) => (
              <Link 
                key={cat} 
                href={`/shop?category=${cat}`}
                className={`${styles.filterItem} ${category === cat || (!category && cat === 'All') ? styles.active : ''}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))
            ) : (
              <div className={styles.noResults}>
                No products found in this category.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
