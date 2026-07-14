"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import styles from './page.module.css';
import { useProducts } from '@/context/ProductContext';
import MarqueeSection from '@/components/MarqueeSection';
import ProductCard from '@/components/ProductCard';
import dynamic from 'next/dynamic';

// Spin wheel only appears after the user has been on the page for a moment.
// Lazy-loading it cuts ~15 KB from the initial JS bundle.
const SpinWheelModal = dynamic(() => import('@/components/SpinWheelModal'), {
  ssr: false,
});

export default function Home() {
  const { products } = useProducts();
  const categoryListRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (categoryListRef.current) {
      categoryListRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const scrollLeft = () => {
    if (categoryListRef.current) {
      categoryListRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const categories = [
    { name: 'BEST SELLERS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg' }, // Owl bust with chain
    { name: 'CHAINS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg' }, // Gold chain
    { name: 'WATCHES', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg' }, // Gold watch
    { name: 'BRACELETS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg' }, // White bracelet
    { name: 'RINGS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg' }, // Ring on chessboard
    { name: 'EARRINGS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.13 PM.jpeg' }, // Diamond earrings
  ];

  // Duplicate categories to create a continuous "roundabout" infinite loop effect
  const roundaboutCategories = [...categories, ...categories, ...categories, ...categories];

  const topDrips = products.slice(0, 4);

  return (
    <>
      <SpinWheelModal />
      <div className={styles.home}>
        {/* 1. Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroSlide}>
            <Image 
              src="/catalog/sunny_ultra_widescreen.png" 
              alt="Hero" 
              fill 
              sizes="100vw"
              className={styles.heroImage}
              priority
            />
            <div className={styles.heroOverlay}>
              <div className="container">
                <h2 className={styles.heroSubtitle}>FORTY FLIPPIN&apos; SALE</h2>
                <h1 className={styles.heroTitle}>UPTO 40% OFF</h1>
                <div className={styles.heroBtns}>
                  <Link href="/shop" className={styles.heroBtnSolid}>SHOP NOW</Link>
                  <Link href="/shop" className={styles.heroBtnOutline}>Glint Core Collection 1.0</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Giant Marquee (Flash Sale) */}
        <MarqueeSection text="FORTY FLIPPIN' SALE - UPTO 40% OFF" />

        {/* 3. Categories */}
        <section className={styles.categories}>
          <div className="container" style={{ position: 'relative' }}>
            <button className={styles.carouselLeftBtn} onClick={scrollLeft} aria-label="Scroll left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            
            <div className={styles.categoryList} ref={categoryListRef}>
              {roundaboutCategories.map((cat, i) => (
                <Link key={`${cat.name}-${i}`} href="/shop" className={styles.categoryItem}>
                  <div className={styles.categoryImageWrapper}>
                    <Image src={cat.image} alt={cat.name} fill sizes="(max-width: 768px) 100vw, 20vw" className={styles.categoryImage} />
                  </div>
                  <span className={styles.categoryName}>{cat.name}</span>
                </Link>
              ))}
            </div>

            <button className={styles.carouselRightBtn} onClick={scrollRight} aria-label="Scroll right">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </section>

      {/* 4. Primary Featured Collections */}
      <section className={styles.primaryCollections}>
        <div className="container">
          <div className={styles.collectionGrid3}>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM.jpeg" alt="Glint" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP GLINT</div>
            </Link>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (1).jpeg" alt="Glint Apparel" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP GLINT APPAREL</div>
            </Link>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (2).jpeg" alt="Glint Essentials" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP GLINT ESSENTIALS</div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Referral Banner */}
      <section className={styles.referral}>
        <div className="container">
          <div className={styles.referralBox}>
            <h2 className={styles.referralTitle}>REFER & EARN</h2>
            <p className={styles.referralText}>Share the love and get rewarded when your friends make a purchase!</p>
            <Link href="/members" className={styles.referralBtn}>BECOME A MEMBER</Link>
          </div>
        </div>
      </section>

      {/* 6. Top Picks */}
      <section className={styles.primaryCollections}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-condensed, sans-serif)', fontSize: '28px', letterSpacing: '3px', marginBottom: '30px', textAlign: 'center' }}>TOP PICKS</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
            {topDrips.map((product) => (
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
        </div>
      </section>

      {/* 7. Secondary Featured Collections */}
      <section className={styles.secondaryCollections}>
        <div className="container">
          <div className={styles.collectionGrid2}>
            <Link href="/shop" className={styles.collectionCardLg}>
              <Image src="/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.09 PM.jpeg" alt="Most Wanted" fill sizes="(max-width: 768px) 100vw, 50vw" />
              <div className={styles.collectionLabelLg}>SHOP MOST WANTED</div>
            </Link>
            <Link href="/shop" className={styles.collectionCardLg}>
              <Image src="/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.11 PM.jpeg" alt="Flash Sale" fill sizes="(max-width: 768px) 100vw, 50vw" />
              <div className={styles.collectionLabelLg}>SHOP FLASH SALE</div>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Members Club Banner */}
      <section className={styles.membersClubBanner}>
        <div className={styles.membersClubContent}>
          <p className={styles.membersClubSubtitle}>LOYAL TO THE VISION</p>
          <h2 className={styles.membersClubTitle}>JOIN THE MEMBERS CLUB</h2>
          <p className={styles.membersClubText}>The most exclusive club in the game. Applications now open.</p>
          <Link href="/members" className={styles.membersClubBtn}>FIND OUT MORE</Link>
        </div>
      </section>
    </div>
    </>
  );
}
