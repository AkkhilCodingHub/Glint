import styles from './legal.module.css';

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>LOGIN</h1>
        </header>
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input type="email" placeholder="Email" style={{ padding: '12px', border: '1px solid #000' }} />
            <input type="password" placeholder="Password" style={{ padding: '12px', border: '1px solid #000' }} />
            <button type="button" style={{ backgroundColor: '#000', color: '#fff', padding: '16px', fontWeight: 'bold' }}>SIGN IN</button>
          </form>
          <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', opacity: 0.6 }}>
            Don&apos;t have an account? <a href="#" style={{ textDecoration: 'underline' }}>Create one</a>
          </p>
        </div>
      </div>
    </div>
  );
}
