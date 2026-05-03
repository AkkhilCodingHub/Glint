import styles from './legal.module.css';
export default function MoviePage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>THE MOVIE SO FAR</h1>
        <p style={{ marginTop: '40px', opacity: 0.6 }}>Coming soon. A journey through the Glint vision.</p>
      </div>
    </div>
  );
}
