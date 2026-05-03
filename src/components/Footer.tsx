import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Join the Team */}
          <div className={styles.column}>
            <h3 className={styles.title}>JOIN THE TEAM</h3>
            <p className={styles.text}>Be the first in line for new drops, limited offers, and VIP community events</p>
            <div className={styles.newsletter}>
              <input type="email" placeholder="Enter your email" className={styles.input} />
              <button className={styles.subscribeBtn}>SUBSCRIBE</button>
            </div>
          </div>

          {/* Customer Support */}
          <div className={styles.column}>
            <h3 className={styles.title}>CUSTOMER SUPPORT</h3>
            <div className={styles.links}>
              <Link href="/contact">Contact Us</Link>
              <Link href="/shipping">Shipping Information</Link>
              <Link href="/track">Track My Order</Link>
              <Link href="/returns">Start Your Return</Link>
              <Link href="/policy">Return & Exchange Policy</Link>
            </div>
          </div>

          {/* Explore */}
          <div className={styles.column}>
            <h3 className={styles.title}>EXPLORE</h3>
            <div className={styles.links}>
              <Link href="/story">The Movie so Far</Link>
              <Link href="/members">The Members Club</Link>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/cookies">Cookie Policy</Link>
              <Link href="/terms">Terms of Business</Link>
            </div>
          </div>

          {/* Shop */}
          <div className={styles.column}>
            <h3 className={styles.title}>SHOP</h3>
            <div className={styles.links}>
              <Link href="/shop">View All</Link>
              <Link href="/shop?category=All">Most Wanted</Link>
              <Link href="/shop?category=Jewelry">Chains</Link>
              <Link href="/shop?category=Jewelry">Bracelets</Link>
              <Link href="/shop?category=All">New This Week</Link>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>&copy; Drip Project 2026</p>
        </div>
      </div>
    </footer>
  );
}
