"use client";

import Image from 'next/image';
import styles from './CartDrawer.module.css';
import Drawer from './Drawer';
import { useUI } from '@/context/UIContext';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartDrawer() {
  const { activeDrawer, closeDrawer } = useUI();
  const { 
    items, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    discountEligibleProductIds, 
    discountedAmount, 
    finalTotal,
    isMounted,
  } = useCart();

  return (
    <Drawer 
      side="right" 
      isOpen={activeDrawer === 'cart'} 
      onClose={closeDrawer} 
      title="SHOPPING CART"
    >
      <div className={styles.cartContent}>
        {items.length > 0 ? (
          <>
            <div className={styles.itemList}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.imageWrapper}>
                    <Image src={item.image} alt={item.name} fill sizes="80px" className={styles.image} />
                  </div>
                  <div className={styles.info}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.variant}>One Size / Default</p>
                    {isMounted && discountEligibleProductIds.includes(item.id) && (
                      <span style={{ color: '#4ade80', fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginTop: '4px' }}>
                        ✓ Wheel Discount Eligible
                      </span>
                    )}
                    <div className={styles.priceRow}>
                      <div className={styles.quantity}>
                        <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <span className={styles.price}>Rs. {(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                    <button className={styles.removeLink} onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              
              {isMounted && discountedAmount > 0 && (
                <div className={styles.summaryRow} style={{ color: '#4ade80', fontSize: '14px', fontWeight: 500 }}>
                  <span>Wheel Discount</span>
                  <span>- Rs. {discountedAmount.toLocaleString()}</span>
                </div>
              )}

              {isMounted && discountedAmount > 0 && (
                <div className={styles.summaryRow} style={{ borderTop: '1px solid #e5e5e5', paddingTop: '12px', marginTop: '12px' }}>
                  <span>Total</span>
                  <span>Rs. {finalTotal.toLocaleString()}</span>
                </div>
              )}

              <p className={styles.taxInfo}>Tax included and shipping calculated at checkout</p>
              <Link href="/checkout" className={styles.checkoutBtn} onClick={closeDrawer}>
                CHECKOUT
              </Link>
            </div>
          </>

        ) : (
          <div className={styles.empty}>
            <p>Your cart is empty</p>
            <button className={styles.shopBtn} onClick={closeDrawer}>CONTINUE SHOPPING</button>
          </div>
        )}
      </div>
    </Drawer>
  );
}
