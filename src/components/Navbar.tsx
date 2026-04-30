import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.announcement}>
        Free Shipping on Orders Above ₹999 | New Arrivals Every Week
      </div>
      <div className={styles.mainNav}>
        <div className={styles.logo}>
          <Link href="/" className="glint-logo">GLINT</Link>
        </div>
        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div className={styles.actions}>
          {/* Cart placeholder */}
          <button className={styles.cartBtn}>
            Cart (0)
          </button>
        </div>
      </div>
    </nav>
  );
}
