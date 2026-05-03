import styles from './legal.module.css';

export default function ReturnsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>START YOUR RETURN</h1>
        </header>
        <section className={styles.content}>
          <div className={styles.section}>
            <h2>Hassle-Free Returns</h2>
            <p>We offer a 7-day return policy for all our products. If you are not satisfied with your purchase, you can initiate a return or exchange within 7 days of delivery.</p>
            <button className="pill-button" style={{ marginTop: '20px' }}>INITIATE RETURN</button>
          </div>
        </section>
      </div>
    </div>
  );
}
