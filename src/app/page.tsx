import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import { products } from '@/data/products';
import MarqueeSection from '@/components/MarqueeSection';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const categories = [
    { name: 'BEST SELLERS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg' },
    { name: 'CHAINS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg' },
    { name: 'BRACELETS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg' },
    { name: 'SHIRTS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg' },
    { name: 'PENDANTS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg' },
    { name: 'RINGS', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg' },
  ];

  const topDrips = products.slice(0, 4);

  return (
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
                <Link href="/shop" className={styles.heroBtnOutline}>Drip Core Collection 1.0</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Giant Marquee (Flash Sale) */}
      <MarqueeSection text="FORTY FLIPPIN' SALE - UPTO 40% OFF" />

      {/* 3. Category Circular Carousel */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.categoryList}>
            {categories.map((cat) => (
              <Link key={cat.name} href="/shop" className={styles.categoryItem}>
                <div className={styles.categoryImageWrapper}>
                  <Image src={cat.image} alt={cat.name} fill sizes="(max-width: 768px) 100vw, 20vw" className={styles.categoryImage} />
                </div>
                <span className={styles.categoryName}>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Primary Featured Collections */}
      <section className={styles.primaryCollections}>
        <div className="container">
          <div className={styles.collectionGrid3}>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg" alt="Drip Project" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP DRIP PROJECT</div>
            </Link>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/WhatsApp Image 2026-04-29 at 10.46.50 PM (1).jpeg" alt="Drip Apparel" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP DRIP APPAREL</div>
            </Link>
            <Link href="/shop" className={styles.collectionCard}>
              <Image src="/catalog/WhatsApp Image 2026-04-29 at 10.47.16 PM (1).jpeg" alt="Drip Essentials" fill sizes="(max-width: 768px) 100vw, 33vw" />
              <div className={styles.collectionLabel}>SHOP DRIP ESSENTIALS</div>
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

      {/* 6. Secondary Featured Collections */}
      <section className={styles.secondaryCollections}>
        <div className="container">
          <div className={styles.collectionGrid2}>
            <Link href="/shop" className={styles.collectionCardLg}>
              <Image src="/catalog/WhatsApp Image 2026-04-29 at 10.47.04 PM (1).jpeg" alt="Most Wanted" fill sizes="(max-width: 768px) 100vw, 50vw" />
              <div className={styles.collectionLabelLg}>SHOP MOST WANTED</div>
            </Link>
            <Link href="/shop" className={styles.collectionCardLg}>
              <Image src="/catalog/WhatsApp Image 2026-04-29 at 10.47.05 PM.jpeg" alt="Flash Sale" fill sizes="(max-width: 768px) 100vw, 50vw" />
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
  );
}
