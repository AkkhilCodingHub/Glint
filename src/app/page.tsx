import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Wear the Glow</h1>
          <p className={styles.heroSubtitle}>
            Experience luxury reimagined. Our curated essentials are crafted for those who demand elegance and quality in every detail.
          </p>
          <Link href="/shop" className="gold-button">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Shop by Category */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Shop by Category</h2>
          <div className={styles.categoryGrid}>
            <CategoryCard 
              name="Jewelry" 
              image="/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg" 
              href="/shop?category=Jewelry"
            />
            <CategoryCard 
              name="Perfumes" 
              image="/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg" 
              href="/shop?category=Perfumes"
            />
            <CategoryCard 
              name="Watches" 
              image="/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg" 
              href="/shop?category=Watches"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Featured Collections</h2>
          <div className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Strip */}
      <section className={styles.storyStrip}>
        <div className="container">
          <p className={styles.storyText}>
            "More than products — an experience defined by quality, elegance, and trust."
          </p>
        </div>
      </section>

      {/* Instagram Section */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>@glintofficial</h2>
          <div className={styles.instaGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={styles.instaTile}>
                <div className={styles.instaPlaceholder}>
                  <div className={styles.instaOverlay}>Instagram</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
