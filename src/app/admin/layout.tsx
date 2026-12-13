"use client";

import styles from './admin.module.css';
import Link from 'next/link';
import { usePathname, redirect } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { useState } from 'react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (status === 'loading') {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh', 
        backgroundColor: '#000', 
        color: '#fff',
        fontFamily: 'monospace',
        fontSize: '14px',
        letterSpacing: '2px'
      }}>
        VERIFYING GLINT CREDENTIALS...
      </div>
    );
  }

  if (status === 'unauthenticated' || (session?.user as { role?: string })?.role !== 'admin') {
    redirect('/');
  }

  const userName = session?.user?.name || 'Admin';
  const userInitial = userName.charAt(0).toUpperCase();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className={styles.adminContainer}>
      {mobileMenuOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}
      <aside className={`${styles.sidebar} ${mobileMenuOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.logo}>GLINT ADMIN</div>
          <button
            type="button"
            className={styles.mobileCloseBtn}
            onClick={closeMobileMenu}
            aria-label="Close admin menu"
          >
            ✕
          </button>
        </div>
        <nav className={styles.nav} onClick={closeMobileMenu}>
          <Link 
            href="/admin" 
            className={`${styles.navItem} ${pathname === '/admin' ? styles.navItemActive : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            href="/admin/orders" 
            className={`${styles.navItem} ${pathname === '/admin/orders' ? styles.navItemActive : ''}`}
          >
            Orders
          </Link>
          <Link 
            href="/admin/products" 
            className={`${styles.navItem} ${pathname === '/admin/products' ? styles.navItemActive : ''}`}
          >
            Products
          </Link>
          <Link 
            href="/admin/customers" 
            className={`${styles.navItem} ${pathname === '/admin/customers' ? styles.navItemActive : ''}`}
          >
            Customers
          </Link>
          <Link 
            href="/admin/members" 
            className={`${styles.navItem} ${pathname === '/admin/members' ? styles.navItemActive : ''}`}
          >
            Members Club
          </Link>
          <Link 
            href="/admin/settings" 
            className={`${styles.navItem} ${pathname === '/admin/settings' ? styles.navItemActive : ''}`}
          >
            Settings
          </Link>
          <Link href="/" className={styles.navItem}>
            View Website
          </Link>
        </nav>
        <div className={styles.sidebarFooter}>
          <button className={styles.logoutBtn} onClick={() => signOut({ callbackUrl: '/account/login' })}>Logout</button>
        </div>
      </aside>
      <main className={styles.mainContent}>
        <header className={styles.adminTopBar}>
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open admin menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <div className={styles.searchContainer}>
            <input type="text" placeholder="Global search..." className={styles.topSearch} />
          </div>
          <div className={styles.topActions}>
            <div className={styles.notificationBell}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
              <span className={styles.badge}>2</span>
            </div>
            <div className={styles.adminProfile}>
              <div className={styles.avatar}>{userInitial}</div>
              <span className={styles.adminName}>{userName}</span>
            </div>
          </div>
        </header>
        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
