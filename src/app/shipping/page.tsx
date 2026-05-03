import styles from './legal.module.css';

export default function ShippingPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>SHIPPING INFORMATION</h1>
        </header>

        <section className={styles.content}>
          <div className={styles.section}>
            <h2>Processing Times</h2>
            <p>Orders are typically processed within 24-48 business hours. During peak periods or sales, processing may take up to 3-4 business days.</p>
          </div>
          <div className={styles.section}>
            <h2>Delivery Estimates</h2>
            <p>Metros: 2-4 business days.</p>
            <p>Rest of India: 4-7 business days.</p>
          </div>
          <div className={styles.section}>
            <h2>Shipping Charges</h2>
            <p>Free Express Shipping on all prepaid orders over India. A nominal fee may apply for Cash on Delivery (COD) orders.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
