"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import styles from './page.module.css';
import { useProducts } from '@/context/ProductContext';
import MarqueeSection from '@/components/MarqueeSection';
import ProductCard from '@/components/ProductCard';
import dynamic from 'next/dynamic';

const SpinWheelModal = dynamic(() => import('@/components/SpinWheelModal'), {
  ssr: false,
});

export default function Home() {
  const { products } = useProducts();
  const categoryListRef = useRef<HTMLDivElement>(null);
  const [assets, setAssets] = useState<Record<string, string>>({});

  useEffect(() => {
    async function fetchAssets() {
      try {
        const res = await fetch('/api/assets');
        if (res.ok) {
          const data = await res.json();
          setAssets(data);
        }
      } catch (err) {
        console.error("Failed to load theme assets:", err);
      }
    }
    fetchAssets();
  }, []);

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

  const getProductImage = (productId: string, fallback: string) => {
    const prod = products.find(p => p.id === productId);
    return prod ? prod.image : fallback;
  };

  const categories = [
    { 
      name: 'BEST SELLERS', 
      image: getProductImage('1', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg') 
    },
    { 
      name: 'CHAINS', 
      image: getProductImage('2', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg') 
    },
    { 
      name: 'WATCHES', 
      image: getProductImage('3', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg') 
    },
    { 
      name: 'BRACELETS', 
      image: getProductImage('5', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg') 
    },
    { 
      name: 'RINGS', 
      image: getProductImage('4', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg') 
    },
    { 
      name: 'EARRINGS', 
      image: getProductImage('6', assets.bg_cuban || '/catalog/WhatsApp Image 2026-04-29 at 10.47.13 PM.jpeg') 
    },
  ];

  const roundaboutCategories = [...categories, ...categories, ...categories, ...categories];
  const topDrips = products.slice(0, 4);

  return (
    <>
      <SpinWheelModal />
      <div className={styles.home}>
        {}
        <section className={styles.hero}>
          <div className={styles.heroSlide}>
            <Image 
              src={assets.hero_image || "/catalog/sunny_ultra_widescreen.png"} 
              alt="Hero" 
              fill 
              sizes="100vw"
              className={styles.heroImage}
              priority
            />
            <div className={styles.heroOverlay}>
              <div className={styles.heroContent}>
                <span className={styles.heroTag}>NEW DROP AVAILABLE</span>
                <h1 className={styles.heroTitle}>GLINT CORE COLLECTION 1.0</h1>
                <p className={styles.heroSubtitle}>Engineered for those who define the culture.</p>
                <div className={styles.heroButtons}>
                  <Link href="/shop" className={styles.primaryBtn}>SHOP NOW</Link>
                  <Link href="/story" className={styles.secondaryBtn}>OUR STORY</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {}
        <MarqueeSection text="FORTY FLIPPIN' SALE - UPTO 40% OFF" />

        {}
        <section className={styles.carouselSection}>
          <div className="container">
            <h2 className={styles.sectionTitle}>SHOP BY CATEGORY</h2>
          </div>
          
          <div className={styles.carouselContainer}>
            <button className={styles.carouselLeftBtn} onClick={scrollLeft} aria-label="Scroll left">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>

            <div className={styles.categoryList} ref={categoryListRef}>
              {roundaboutCategories.map((cat, idx) => (
                <Link key={idx} href="/shop" className={styles.categoryItem}>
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

        {}
        <section className={styles.primaryCollections}>
          <div className="container">
            <div className={styles.collectionGrid3}>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_1 || "/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM.jpeg"} alt="Glint" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>SHOP GLINT</div>
              </Link>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_2 || "/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (1).jpeg"} alt="Glint Apparel" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>SHOP GLINT APPAREL</div>
              </Link>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_3 || "/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.07 PM (2).jpeg"} alt="Glint Essentials" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>SHOP GLINT ESSENTIALS</div>
              </Link>
            </div>
          </div>
        </section>

        {}
        <section className={styles.referral}>
          <div className="container">
            <div className={styles.referralBox}>
              <h2 className={styles.referralTitle}>REFER & EARN</h2>
              <p className={styles.referralText}>Share the love and get rewarded when your friends make a purchase!</p>
              <Link href="/members" className={styles.referralBtn}>BECOME A MEMBER</Link>
            </div>
          </div>
        </section>

        {}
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

        {}
        <section className={styles.secondaryCollections}>
          <div className="container">
            <div className={styles.collectionGrid2}>
              <Link href="/shop" className={styles.collectionCardLg}>
                <Image src={assets.main_page_4 || "/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.09 PM.jpeg"} alt="Most Wanted" fill sizes="(max-width: 768px) 100vw, 50vw" />
                <div className={styles.collectionLabelLg}>SHOP MOST WANTED</div>
              </Link>
              <Link href="/shop" className={styles.collectionCardLg}>
                <Image src={assets.main_page_5 || "/catalog/main page pic/WhatsApp Image 2026-05-03 at 5.11.11 PM.jpeg"} alt="Flash Sale" fill sizes="(max-width: 768px) 100vw, 50vw" />
                <div className={styles.collectionLabelLg}>SHOP FLASH SALE</div>
              </Link>
            </div>
          </div>
        </section>

        {}
        <section 
          className={styles.membersClubBanner}
          style={assets.bg_cuban ? { backgroundImage: `url(${assets.bg_cuban})` } : undefined}
        >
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
