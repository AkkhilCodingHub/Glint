"use client";

import styles from './coming-soon.module.css';
import Link from 'next/link';
import { useMembership } from '@/context/MembershipContext';

export default function ApparelComingSoon() {
  const { auraPoints } = useMembership();

  return (
    <div className={styles.container}>
      <div className={styles.auraWrapper}>
        <div className={styles.aura}></div>
        <div className={styles.aura}></div>
        <div className={styles.aura}></div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.auraPoints}>
          <span className={styles.pointsLabel}>AURA FARMING IN PROGRESS</span>
          <div className={styles.counter}>
            <span className={styles.number}>+{auraPoints.toLocaleString()}</span>
            <span className={styles.pts}>PTS</span>
          </div>
        </div>

        <h1 className={styles.title}>GLINT APPAREL</h1>
        <p className={styles.subtitle}>ESTABLISHING THE NEW STANDARD. COMING SOON.</p>
        
        <div className={styles.actions}>
          <Link href="/" className={styles.backBtn}>BACK TO HOME</Link>
        </div>
      </div>

      <div className={styles.footer}>
        <p>LOYAL TO THE VISION</p>
      </div>
    </div>
  );
}
