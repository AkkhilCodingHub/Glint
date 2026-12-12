"use client";

import styles from '@/components/legal.module.css';
import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>CONTACT US</h1>
        </header>
        <div className={styles.content}>
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <h2>MESSAGE RECEIVED</h2>
              <p>Thank you for reaching out. A member of our concierge team will contact you shortly.</p>
              <button 
                onClick={() => setSubmitted(false)}
                style={{ backgroundColor: '#000', color: '#fff', padding: '12px 24px', border: 'none', cursor: 'pointer', marginTop: '20px' }}
              >
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px', margin: '0 auto' }}>
              <p style={{ textAlign: 'center', marginBottom: '30px' }}>For inquiries regarding orders, collaborations, or general information, please use the form below.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold' }}>FULL NAME</label>
                <input type="text" required style={{ padding: '12px', border: '1px solid #eee' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold' }}>EMAIL ADDRESS</label>
                <input type="email" required style={{ padding: '12px', border: '1px solid #eee' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold' }}>MESSAGE</label>
                <textarea required rows={5} style={{ padding: '12px', border: '1px solid #eee', resize: 'none' }}></textarea>
              </div>

              <button type="submit" style={{ backgroundColor: '#000', color: '#fff', padding: '16px', border: 'none', fontWeight: 'bold', letterSpacing: '1px', cursor: 'pointer' }}>
                SUBMIT INQUIRY
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
