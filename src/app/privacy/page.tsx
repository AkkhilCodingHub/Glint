import styles from './legal.module.css';
export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>PRIVACY POLICY</h1>
        <p style={{ marginTop: '40px', opacity: 0.6 }}>Your privacy is important to us. This policy outlines how we collect and use your data.</p>
      </div>
    </div>
  );
}
