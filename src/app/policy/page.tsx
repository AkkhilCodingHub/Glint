import styles from './legal.module.css';

export default function PolicyPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>RETURN & EXCHANGE POLICY</h1>
        </header>
        <section className={styles.content}>
          <div className={styles.section}>
            <h2>Eligibility</h2>
            <p>To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging.</p>
          </div>
          <div className={styles.section}>
            <h2>Exchanges</h2>
            <p>The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
