"use client";

import Image from 'next/image';
import styles from './CartDrawer.module.css';
import Drawer from './Drawer';
import { useUI } from '@/context/UIContext';
import { products } from '@/data/products';

export default function CartDrawer() {
  const { activeDrawer, closeDrawer } = useUI();
  
  // For demo, we'll just show the first product if the cart is "not empty"
  const cartItems = products.slice(0, 1);

  return (
    <Drawer 
      side="right" 
      isOpen={activeDrawer === 'cart'} 
      onClose={closeDrawer} 
      title="SHOPPING CART"
    >
      <div className={styles.cartContent}>
        {cartItems.length > 0 ? (
          <>
            <div className={styles.itemList}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.imageWrapper}>
                    <Image src={item.image} alt={item.name} fill sizes="80px" className={styles.image} />
                  </div>
                  <div className={styles.info}>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.variant}>One Size / Default</p>
                    <div className={styles.priceRow}>
                      <div className={styles.quantity}>
                        <button className={styles.qtyBtn}>-</button>
                        <span>1</span>
                        <button className={styles.qtyBtn}>+</button>
                      </div>
                      <span className={styles.price}>Rs. {item.price.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.upsell}>
              <h4 className={styles.upsellTitle}>You may also like</h4>
              <div className={styles.upsellGrid}>
                {products.slice(1, 3).map((p) => (
                  <div key={p.id} className={styles.upsellItem}>
                    <div className={styles.upsellImage}>
                      <Image src={p.image} alt={p.name} fill sizes="120px" />
                    </div>
                    <div className={styles.upsellInfo}>
                      <span className={styles.upsellName}>{p.name}</span>
                      <span className={styles.upsellPrice}>Rs. {p.price.toLocaleString()}</span>
                    </div>
                    <button className={styles.addBtn}>+</button>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.footer}>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>Rs. {cartItems[0].price.toLocaleString()}</span>
              </div>
              <p className={styles.taxInfo}>Tax included and shipping calculated at checkout</p>
              <button className={styles.checkoutBtn}>CHECKOUT</button>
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
