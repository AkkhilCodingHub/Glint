"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useUI } from '@/context/UIContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import LiquidGlassSurface from './LiquidGlassSurface';

export default function Navbar() {
  const { openDrawer } = useUI();
  const { items, isMounted } = useCart();
  const { wishlistCount } = useWishlist();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightBackdrop = isScrolled || !isHome;
  const headerClass = isHome
    ? `${styles.header} ${styles.fixed} ${isScrolled ? styles.solid : styles.transparent}`
    : `${styles.header} ${styles.sticky} ${styles.solid}`;

  return (
    <header className={headerClass}>
      <div className={styles.announcement}>
        <div className={styles.marquee}>
          <span>UPTO 40% OFF — NO CODE REQUIRED — FORTY FLIPPIN&apos; SALE — FREE EXPRESS SHIPPING ALL OVER INDIA — CASH ON DELIVERY AVAILABLE NOW</span>
        </div>
      </div>
      <div className={styles.navbarShell}>
        <LiquidGlassSurface
          fullWidth
          cornerRadius={999}
          padding="10px 24px"
          displacementScale={45}
          blurAmount={0.09}
          saturation={145}
          aberrationIntensity={1.6}
          elasticity={0.04}
          overLight={isLightBackdrop}
          className={styles.glassNav}
        >
          <div className={styles.navbar}>
            <div className={styles.left}>
              <button className={styles.iconBtn} onClick={() => openDrawer('nav')} aria-label="Open menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                <span className={styles.menuLabel}>MENU</span>
              </button>
            </div>

            <div className={styles.center}>
              <Link href="/" className={styles.logo}>
                <span className={styles.logoText}>GLINT</span>
              </Link>
            </div>

            <div className={styles.right}>
              <div className={styles.currency}>
                <span>INR</span>
              </div>
              <Link href="/shop" className={styles.iconBtn} aria-label="Search & Shop">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </Link>
              <Link href="/account" className={styles.iconBtn} aria-label="Account">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </Link>
              <Link href="/account/wishlist" className={styles.iconBtn} aria-label="Wishlist">
                <div className={styles.cartIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  {isMounted && wishlistCount > 0 && (
                    <span className={styles.cartCount}>{wishlistCount}</span>
                  )}
                </div>
              </Link>
              <button className={styles.cartBtn} onClick={() => openDrawer('cart')} aria-label="Open cart">
                <div className={styles.cartIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                  {isMounted && cartCount > 0 && (
                    <span className={styles.cartCount}>{cartCount}</span>
                  )}
                </div>
              </button>
            </div>
          </div>
        </LiquidGlassSurface>
      </div>
    </header>
  );
}
