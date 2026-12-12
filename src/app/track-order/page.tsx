import styles from './track.module.css';

export default function TrackOrderPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>TRACK YOUR ORDER</h1>
          <p className={styles.subtitle}>Enter your order details below to see the status of your shipment.</p>
        </header>

        <div className={styles.formBox}>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label>ORDER NUMBER</label>
              <input type="text" placeholder="e.g. #12345" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <label>EMAIL ADDRESS</label>
              <input type="email" placeholder="email@example.com" className={styles.input} />
            </div>
            <button type="button" className={styles.trackBtn}>TRACK STATUS</button>
          </form>
        </div>

        <div className={styles.help}>
          <p>Need help? <a href="/contact">Contact Support</a></p>
        </div>
      </div>
    </div>
  );
}
