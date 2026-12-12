"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRef, useEffect, useState } from 'react';
import styles from './page.module.css';
import { useProducts } from '@/context/ProductContext';
import MarqueeSection from '@/components/MarqueeSection';
import ProductCard from '@/components/ProductCard';
import LiquidGlassSurface from '@/components/LiquidGlassSurface';
import dynamic from 'next/dynamic';

const SpinWheelModal = dynamic(() => import('@/components/SpinWheelModal'), {
  ssr: false,
});

export default function Home() {
  const { products } = useProducts();
  const categoryListRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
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
      image: getProductImage('1', assets.main_page_1 || '/api/media?type=asset&key=main_page_1') 
    },
    { 
      name: 'CHAINS', 
      image: getProductImage('2', assets.bg_cuban || '/api/media?type=asset&key=bg_cuban') 
    },
    { 
      name: 'WATCHES', 
      image: getProductImage('3', assets.main_page_4 || '/api/media?type=asset&key=main_page_4') 
    },
    { 
      name: 'BRACELETS', 
      image: getProductImage('8', assets.main_page_3 || '/api/media?type=asset&key=main_page_3') 
    },
    { 
      name: 'RINGS', 
      image: getProductImage('4', assets.main_page_2 || '/api/media?type=asset&key=main_page_2') 
    },
    { 
      name: 'EARRINGS', 
      image: getProductImage('6', assets.main_page_5 || '/api/media?type=asset&key=main_page_5') 
    },
  ];

  const roundaboutCategories = [...categories, ...categories, ...categories, ...categories];
  const topDrips = products.slice(0, 4);

  return (
    <>
      <SpinWheelModal />
      <div className={styles.home}>
        {/* HERO SECTION */}
        <section ref={heroRef} className={styles.hero}>
          <div className={styles.heroSlide}>
            <Image 
              src={assets.hero_image || "/api/media?type=asset&key=hero_image"} 
              alt="Hero" 
              fill 
              sizes="100vw"
              className={styles.heroImage}
              priority
            />
            <div className={styles.heroOverlay}>
              <h1 className={styles.heroTitle}>AURA IS EVERYTHING.</h1>
              <div className={styles.heroBtns}>
                <Link href="/shop" className={styles.heroGlassLink}>
                  <LiquidGlassSurface
                    mouseContainer={heroRef}
                    cornerRadius={999}
                    padding="16px 38px"
                    displacementScale={64}
                    blurAmount={0.09}
                    saturation={155}
                    aberrationIntensity={2.2}
                    elasticity={0.28}
                    className={styles.heroGlassPrimary}
                  >
                    <span className={styles.heroBtnText}>SHOP NOW</span>
                  </LiquidGlassSurface>
                </Link>
                <Link href="/about" className={styles.heroGlassLink}>
                  <LiquidGlassSurface
                    mouseContainer={heroRef}
                    cornerRadius={999}
                    padding="16px 38px"
                    displacementScale={56}
                    blurAmount={0.08}
                    saturation={140}
                    aberrationIntensity={1.8}
                    elasticity={0.24}
                  >
                    <span className={styles.heroBtnText}>THE VISION</span>
                  </LiquidGlassSurface>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <MarqueeSection text="FORTY FLIPPIN' SALE - UPTO 40% OFF" />

        {/* SHOP BY CATEGORY */}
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

        {/* PRIMARY COLLECTIONS */}
        <section className={styles.primaryCollections}>
          <div className="container">
            <div className={styles.collectionGrid3}>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_1 || "/api/media?type=asset&key=main_page_1"} alt="Glint" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>
                  <LiquidGlassSurface cornerRadius={999} padding="10px 22px" displacementScale={48} blurAmount={0.09} saturation={145} elasticity={0.2}>
                    <span className={styles.collectionLabelText}>SHOP GLINT</span>
                  </LiquidGlassSurface>
                </div>
              </Link>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_2 || "/api/media?type=asset&key=main_page_2"} alt="Glint Apparel" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>
                  <LiquidGlassSurface cornerRadius={999} padding="10px 22px" displacementScale={48} blurAmount={0.09} saturation={145} elasticity={0.2}>
                    <span className={styles.collectionLabelText}>SHOP GLINT APPAREL</span>
                  </LiquidGlassSurface>
                </div>
              </Link>
              <Link href="/shop" className={styles.collectionCard}>
                <Image src={assets.main_page_3 || "/api/media?type=asset&key=main_page_3"} alt="Glint Essentials" fill sizes="(max-width: 768px) 100vw, 33vw" />
                <div className={styles.collectionLabel}>
                  <LiquidGlassSurface cornerRadius={999} padding="10px 22px" displacementScale={48} blurAmount={0.09} saturation={145} elasticity={0.2}>
                    <span className={styles.collectionLabelText}>SHOP GLINT ESSENTIALS</span>
                  </LiquidGlassSurface>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* REFERRAL PROMO */}
        <section className={styles.referral}>
          <div className="container">
            <div className={styles.referralBox}>
              <h2 className={styles.referralTitle}>REFER & EARN</h2>
              <p className={styles.referralText}>Share the love and get rewarded when your friends make a purchase!</p>
              <Link href="/members" className={styles.referralGlassLink}>
                <LiquidGlassSurface
                  cornerRadius={999}
                  padding="16px 40px"
                  displacementScale={55}
                  blurAmount={0.09}
                  saturation={150}
                  elasticity={0.24}
                >
                  <span className={styles.heroBtnText}>BECOME A MEMBER</span>
                </LiquidGlassSurface>
              </Link>
            </div>
          </div>
        </section>

        {/* TOP PICKS / BEST SELLERS */}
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

        {/* SECONDARY COLLECTIONS */}
        <section className={styles.secondaryCollections}>
          <div className="container">
            <div className={styles.collectionGrid2}>
              <Link href="/shop" className={styles.collectionCardLg}>
                <Image src={assets.main_page_4 || "/api/media?type=asset&key=main_page_4"} alt="Most Wanted" fill sizes="(max-width: 768px) 100vw, 50vw" />
                <div className={styles.collectionLabelLg}>
                  <LiquidGlassSurface cornerRadius={999} padding="12px 28px" displacementScale={52} blurAmount={0.09} saturation={145} elasticity={0.2}>
                    <span className={styles.collectionLabelLgText}>SHOP MOST WANTED</span>
                  </LiquidGlassSurface>
                </div>
              </Link>
              <Link href="/shop" className={styles.collectionCardLg}>
                <Image src={assets.main_page_5 || "/api/media?type=asset&key=main_page_5"} alt="Flash Sale" fill sizes="(max-width: 768px) 100vw, 50vw" />
                <div className={styles.collectionLabelLg}>
                  <LiquidGlassSurface cornerRadius={999} padding="12px 28px" displacementScale={52} blurAmount={0.09} saturation={145} elasticity={0.2}>
                    <span className={styles.collectionLabelLgText}>SHOP FLASH SALE</span>
                  </LiquidGlassSurface>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {}
        <section 
          className={styles.membersClubBanner}
          style={assets.bg_cuban ? { backgroundImage: `url(${assets.bg_cuban})` } : undefined}
        >
          <LiquidGlassSurface
            cornerRadius={28}
            padding="44px 48px"
            displacementScale={55}
            blurAmount={0.1}
            saturation={145}
            elasticity={0.08}
            className={styles.membersClubGlass}
          >
            <div className={styles.membersClubContent}>
              <p className={styles.membersClubSubtitle}>LOYAL TO THE VISION</p>
              <h2 className={styles.membersClubTitle}>JOIN THE MEMBERS CLUB</h2>
              <p className={styles.membersClubText}>The most exclusive club in the game. Applications now open.</p>
              <Link href="/members" className={styles.membersClubBtn}>FIND OUT MORE</Link>
            </div>
          </LiquidGlassSurface>
        </section>
      </div>
    </>
  );
}
