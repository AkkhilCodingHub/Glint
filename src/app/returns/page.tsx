import styles from './legal.module.css';

export default function ReturnsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>START YOUR EXCHANGE</h1>
        </header>
        <section className={styles.content}>
          <div className={styles.section}>
            <h2>Hassle-Free Exchanges</h2>
            <p>We offer a 7-day exchange window for all our products. If you would like to swap your item for a different size or style, you can initiate an exchange within 7 days of delivery.</p>
            <button className="pill-button" style={{ marginTop: '20px' }}>INITIATE EXCHANGE</button>
          </div>
        </section>
      </div>
    </div>
  );
}
