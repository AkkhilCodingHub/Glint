"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { useUI } from '@/context/UIContext';

export default function Navbar() {
  const { openDrawer } = useUI();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      <div className={styles.navbar}>
        <div className={styles.left}>
          <button className={styles.iconBtn} onClick={() => openDrawer('nav')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            <span className={styles.menuLabel}>MENU</span>
          </button>
        </div>
        
        <div className={styles.center}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoText}>DRIP</span>
            <span className={styles.logoTextSub}>PROJECT</span>
          </Link>
        </div>

        <div className={styles.right}>
          <div className={styles.currency}>
            <span>INR</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </div>
          <button className={styles.iconBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className={styles.cartBtn} onClick={() => openDrawer('cart')}>
            <div className={styles.cartIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
              <span className={styles.cartCount}>0</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
