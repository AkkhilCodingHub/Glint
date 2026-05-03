"use client";

import styles from './members.module.css';
import Link from 'next/link';
import { useMembership } from '@/context/MembershipContext';

export default function MembersPage() {
  const { joinClub, memberCount } = useMembership();

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>THE MEMBERS CLUB</h1>
          <p className={styles.subtitle}>Loyal to the vision. Exclusive access for the Glint community.</p>
          {memberCount > 0 && (
            <p className={styles.memberStatus}>AURA SECURED. Total members: {memberCount}</p>
          )}
        </header>

        <section className={styles.content}>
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
          
          <div className={styles.actions}>
            <button className={styles.mainBtn} onClick={joinClub}>JOIN THE CLUB</button>
            <p>Already a member? <Link href="/account/login">Log in here</Link></p>
          </div>
        </section>
      </div>
    </div>
  );
}
