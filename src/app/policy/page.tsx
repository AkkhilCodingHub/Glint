import styles from './legal.module.css';

export default function PolicyPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>EXCHANGE POLICY</h1>
        </header>
        <section className={styles.content}>
          <div className={styles.section}>
            <h2>Eligibility</h2>
            <p>To be eligible for an exchange, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. Exchange requests must be made within 7 days of delivery.</p>
          </div>
          <div className={styles.section}>
            <h2>Exchanges</h2>
            <p>To initiate an exchange, please use our online portal. Once your request is approved and the original item is received and inspected, we will process the exchange and ship out your new selection.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
