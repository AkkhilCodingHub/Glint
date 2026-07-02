"use client";

import { useState, useEffect } from 'react';
import styles from './SpinWheelModal.module.css';
import { useCart } from '@/context/CartContext';

export default function SpinWheelModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasSpun, setHasSpun] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const savedDiscount = localStorage.getItem('glint_wheel_discount');
      return !!savedDiscount && Number(savedDiscount) > 0;
    }
    return false;
  });
  const [wonAmount, setWonAmount] = useState<number | null>(() => {
    if (typeof window !== 'undefined') {
      const savedDiscount = localStorage.getItem('glint_wheel_discount');
      return savedDiscount ? Number(savedDiscount) : null;
    }
    return null;
  });

  const { applyWheelDiscount } = useCart();

  useEffect(() => {
    // Show modal slightly after page load if the user has not spun yet
    if (!hasSpun) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [hasSpun]);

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

      const finalAngle = (360 - (newRotation % 360)) % 360;
      let wonDiscount = 100;
      if ((finalAngle >= 90 && finalAngle < 180) || (finalAngle >= 270 && finalAngle < 360)) {
        wonDiscount = 200;
      }
      setWonAmount(wonDiscount);
      applyWheelDiscount(wonDiscount);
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

        {hasSpun && wonAmount && (
          <div className={styles.congratsMessage}>
            🎉 Congratulations! You won <strong>₹{wonAmount} OFF</strong>!
            <p className={styles.subtext}>Applied to eligible items in your cart.</p>
          </div>
        )}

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
