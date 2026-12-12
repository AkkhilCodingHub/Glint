import clientPromise from '@/lib/mongodb';
import styles from './about.module.css';

export default async function AboutPage() {
  let bgAbout: string | null = '/api/media?type=asset&key=bg_about';
  try {
    const client = await clientPromise;
    const db = client.db();
    const record = await db.collection('assets').findOne({ name: 'theme_assets' });
    if (record && record.data && record.data.bg_about) {
      bgAbout = record.data.bg_about;
    }
  } catch (err) {
    console.error("Failed to load bg_about from db:", err);
  }

  return (
    <div className={styles.aboutPage}>
      <header 
        className={styles.hero}
        style={bgAbout ? { backgroundImage: `url(${bgAbout})` } : undefined}
      >
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>The Glint Story</h1>
        </div>
      </header>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.brandDescription}>
            <p>
              Founded on the principles of quality, elegance, and trust, Glint is more than just a brand — it&apos;s a curated lifestyle. We believe that true luxury lies in the details, which is why we meticulously select every piece in our collection.
            </p>
            <p>
              From the sparkle of our artificial jewelry to the complex notes of our premium perfumes and the timeless precision of our watches, Glint is designed for those who carry themselves with boldness and grace.
            </p>
            <p>
              Our mission is to bring you curated luxury essentials that inspire confidence and define your personal style. Every product we offer is a testament to our commitment to excellence.
            </p>
          </div>

          <div className={styles.values}>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <div className={styles.valueGrid}>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>Q</div>
                <h3>Quality</h3>
                <p>We never compromise on the materials or craftsmanship of our products.</p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>E</div>
                <h3>Elegance</h3>
                <p>Sophistication is at the heart of everything we create and curate.</p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>T</div>
                <h3>Trust</h3>
                <p>Building lasting relationships with our customers through transparency and reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
