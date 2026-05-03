import styles from './legal.module.css';
export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>TERMS OF BUSINESS</h1>
        <p style={{ marginTop: '40px', opacity: 0.6 }}>By using our site, you agree to the following terms and conditions.</p>
      </div>
    </div>
  );
}
