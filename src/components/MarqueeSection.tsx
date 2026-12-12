"use client";

import React from 'react';
import styles from './MarqueeSection.module.css';

interface MarqueeSectionProps {
  text: string;
  count?: number;
}

export default function MarqueeSection({ text, count = 10 }: MarqueeSectionProps) {
  return (
    <div className={styles.marqueeSection}>
      <div className={styles.marqueeContent}>
        {Array.from({ length: count }).map((_, i) => (
          <span key={i} className={styles.text}>{text}</span>
        ))}
      </div>
    </div>
  );
}
