import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className="glint-logo" style={{ fontSize: '2rem' }}>GLINT</div>
            <p className={styles.tagline}>Curated Luxury Essentials for the Bold.</p>
          </div>
          <div className={styles.nav}>
            <div className={styles.column}>
              <h4>Navigation</h4>
              <Link href="/">Home</Link>
              <Link href="/shop">Shop</Link>
              <Link href="/about">About Us</Link>
              <Link href="/contact">Contact</Link>
            </div>
            <div className={styles.column}>
              <h4>Support</h4>
              <Link href="/shipping">Shipping Info</Link>
              <Link href="/returns">Returns & Exchanges</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Service</Link>
            </div>
            <div className={styles.column}>
              <h4>Contact Info</h4>
              <p>Email: bajwasunny902@gmail.com</p>
              <p>Phone: +91 98175 24135</p>
              <p>Instagram: @glintofficial</p>
              <p>Mon–Sat: 10AM–7PM</p>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} GLINT. All Rights Reserved.</p>
          <div className={styles.socials}>
            <a href="https://instagram.com/glintofficial" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
