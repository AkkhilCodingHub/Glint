"use client";

import { useState, useEffect } from 'react';
import styles from './SpinWheelModal.module.css';

export default function SpinWheelModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);

  useEffect(() => {
    // Show modal slightly after page load to mimic marketing popup behavior
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  const handleSpin = () => {
    if (isSpinning || hasSpun) return;
    
    setIsSpinning(true);
    
    // Spin at least 5 full times, plus a random offset between 0 and 360
    const randomOffset = Math.floor(Math.random() * 360);
    const newRotation = rotation + (360 * 5) + randomOffset;
    
    setRotation(newRotation);

    // Wait for the animation to finish (4s)
    setTimeout(() => {
      setIsSpinning(false);
      setHasSpun(true);
    }, 4000);
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close">
          &times;
        </button>

        <div className={styles.logo}>GLINT</div>
        <h2 className={styles.title}>Spin to Win Exclusive Discount</h2>

        <div className={styles.wheelContainer}>
          <div className={styles.pointer}></div>
          <div 
            className={styles.wheel} 
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning ? 'transform 4s cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none'
            }}
          >
            {/* The 4 segments are absolutely positioned and rotated inside the wheel */}
            <div className={`${styles.segment} ${styles.segment1}`}>Get ₹100 OFF</div>
            <div className={`${styles.segment} ${styles.segment2}`}>Get ₹200 OFF</div>
            <div className={`${styles.segment} ${styles.segment3}`}>Get ₹100 OFF</div>
            <div className={`${styles.segment} ${styles.segment4}`}>Get ₹200 OFF</div>
          </div>
          <div className={styles.centerDot}></div>
        </div>

        <button 
          className={styles.spinBtn} 
          onClick={handleSpin}
          disabled={isSpinning || hasSpun}
        >
          {hasSpun ? 'Discount Claimed!' : 'Spin Now'}
        </button>
      </div>
    </div>
  );
}
