"use client";

import { useState } from 'react';
import styles from './members.module.css';
import { useMembership } from '@/context/MembershipContext';

export default function MembersPage() {
  const { joinClub, memberCount, isMember, auraPoints } = useMembership();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    joinClub(email, phone);
    
    try {
      await fetch('/api/notify/membership', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          phone,
          memberId: memberCount + 1,
          auraPoints: 1000 // Mock starting points
        })
      });
    } catch (err) {
      console.error("Failed to notify:", err);
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>THE MEMBERS CLUB</h1>
          <p className={styles.subtitle}>Loyal to the vision. Exclusive access for the Glint community.</p>
          {isMember && (
            <div className={styles.successState}>
              <div className={styles.memberCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardLogo}>GLINT</span>
                  <span className={styles.cardTier}>ELITE MEMBER</span>
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.memberStatus}>AURA SECURED: {auraPoints.toLocaleString()} PTS</p>
                  <p className={styles.welcomeText}>MEMBER #{1000 + memberCount}</p>
                </div>
              </div>
              <p className={styles.welcomeMessage}>Welcome to the vision. Exclusive drops are now unlocked for you.</p>
            </div>
          )}
        </header>

        <section className={styles.content}>
          {!isMember ? (
            <form onSubmit={handleSubmit} className={styles.joinForm}>
              <div className={styles.inputGroup}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  required 
                />
              </div>
              <button type="submit" className={styles.mainBtn}>JOIN THE CLUB</button>
              <div className={styles.membershipDisclaimer}>
                <p>Note: Members Club is a separate community identity. Joining does not create a store account for orders.</p>
              </div>
            </form>
          ) : (
            <div className={styles.benefitGrid}>
              <div className={styles.card}>
                <h3>EARN POINTS</h3>
                <p>Earn points for every purchase and redeem them for exclusive discounts.</p>
              </div>
              <div className={styles.card}>
                <h3>EARLY ACCESS</h3>
                <p>Be the first to shop our newest drops and limited collections.</p>
              </div>
              <div className={styles.card}>
                <h3>VIP EVENTS</h3>
                <p>Get invited to exclusive community events and pop-ups.</p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
