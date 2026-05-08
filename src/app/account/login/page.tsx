"use client";

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import styles from './legal.module.css';

export default function LoginPage() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn('credentials', {
      email,
      password,
      callbackUrl: '/admin',
      redirect: true,
    });
    if (res?.error) setError('Invalid admin credentials');
  };

  return (
    <div className={styles.page}>
      <div className="container" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: '0', right: '0' }}>
          <button 
            onClick={() => setIsAdminMode(!isAdminMode)}
            style={{ 
              fontSize: '11px', 
              letterSpacing: '1px', 
              textDecoration: 'underline',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              opacity: 0.6
            }}
          >
            {isAdminMode ? 'CUSTOMER LOGIN' : 'ADMIN LOGIN'}
          </button>
        </div>

        <header className={styles.header}>
          <h1 className={styles.title}>{isAdminMode ? 'ADMIN LOGIN' : 'LOGIN'}</h1>
        </header>

        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          {isAdminMode ? (
            <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input 
                type="email" 
                placeholder="Admin Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ padding: '12px', border: '1px solid #000' }} 
                required
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ padding: '12px', border: '1px solid #000' }} 
                required
              />
              {error && <p style={{ color: 'red', fontSize: '12px' }}>{error}</p>}
              <button type="submit" style={{ backgroundColor: '#000', color: '#fff', padding: '16px', fontWeight: 'bold' }}>
                ADMIN SIGN IN
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <button 
                onClick={() => signIn('google', { callbackUrl: '/' })}
                style={{ 
                  backgroundColor: '#fff', 
                  color: '#000', 
                  border: '1px solid #000',
                  padding: '16px', 
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px'
                }}
              >
                SIGN IN WITH GOOGLE
              </button>
              
              <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
                <span style={{ padding: '0 10px', fontSize: '12px', opacity: 0.5 }}>OR</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
              </div>

              <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input type="email" placeholder="Email" style={{ padding: '12px', border: '1px solid #000' }} />
                <input type="password" placeholder="Password" style={{ padding: '12px', border: '1px solid #000' }} />
                <button type="button" style={{ backgroundColor: '#000', color: '#fff', padding: '16px', fontWeight: 'bold' }}>
                  SIGN IN
                </button>
              </form>
            </div>
          )}
          
          <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #eee', textAlign: 'center' }}>
            <h3 style={{ fontSize: '13px', letterSpacing: '2px', marginBottom: '10px' }}>THE MEMBERS CLUB</h3>
            <p style={{ fontSize: '12px', opacity: 0.6, marginBottom: '15px' }}>Looking to secure your AURA and join our community? Membership is separate from store accounts.</p>
            <a href="/members" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'underline' }}>JOIN THE CLUB</a>
          </div>

          <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', opacity: 0.6 }}>
            Don&apos;t have an account? <a href="#" style={{ textDecoration: 'underline' }}>Create one</a>
          </p>
        </div>
      </div>
    </div>
  );
}
