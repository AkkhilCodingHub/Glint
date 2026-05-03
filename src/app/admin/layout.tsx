import styles from './admin.module.css';
import Link from 'next/link';

export const metadata = {
  title: 'GLINT | Admin Dashboard',
  description: 'Admin panel for managing Glint orders and inventory.',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>GLINT ADMIN</div>
        <nav className={styles.nav}>
          <Link href="/admin" className={`${styles.navItem} ${styles.navItemActive}`}>
            Dashboard
          </Link>
          <Link href="#" className={styles.navItem}>
            Orders
          </Link>
          <Link href="#" className={styles.navItem}>
            Products
          </Link>
          <Link href="#" className={styles.navItem}>
            Customers
          </Link>
          <Link href="#" className={styles.navItem}>
            Settings
          </Link>
        </nav>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
}
