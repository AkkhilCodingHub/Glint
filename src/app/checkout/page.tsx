"use client";

import { useSession, signIn } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import styles from "./checkout.module.css";
import Image from "next/image";
import { useState } from "react";

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { items, subtotal, discountedAmount, finalTotal, discountEligibleProductIds, isMounted } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    phone: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  if (status === "loading") return <div className={styles.loading}>Loading...</div>;

  if (!session) {
    return (
      <div className={styles.loginRequired}>
        <h1>LOGIN REQUIRED</h1>
        <p>Please sign in with Google to proceed with your purchase.</p>
        <button onClick={() => signIn("google")} className={styles.loginBtn}>
          SIGN IN WITH GOOGLE
        </button>
      </div>
    );
  }

  const handlePayment = async () => {
    if (items.length === 0) return;
    setIsProcessing(true);

    try {
      // 1. Create Order on Server
      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalTotal,
          receipt: `rcpt_${Math.floor(Math.random() * 1000000)}`
        }),
      });
      const order = await res.json();

      if (!res.ok) throw new Error(order.error || 'Failed to create order');

      // 2. Initialize Razorpay Modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_your_key_here',
        amount: order.amount,
        currency: order.currency,
        name: "GLINT",
        description: "Premium Accessories Purchase",
        order_id: order.id,
        handler: function (response: RazorpayResponse) {
          // Store address for the invoice system
          localStorage.setItem('glint_order_address', JSON.stringify(address));
          // Success! Redirect to success page
          window.location.href = `/checkout/success?orderId=${order.id}&paymentId=${response.razorpay_payment_id}`;
        },
        prefill: {
          name: session?.user?.name,
          email: session?.user?.email,
        },
        theme: {
          color: "#000000",
        },
      };

      type RazorpayWindow = { Razorpay: new (opts: Record<string, unknown>) => { open: () => void } };
      const RazorpayConstructor = (window as unknown as RazorpayWindow).Razorpay;
      const rzp = new RazorpayConstructor(options as Record<string, unknown>);
      rzp.open();
    } catch (error) {
      console.error("Payment Error:", error);
      alert("Failed to initialize payment. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.checkoutPage}>
      <div className="container">
        <h1 className={styles.title}>CHECKOUT</h1>
        
        <div className={styles.layout}>
          <div className={styles.orderSummary}>
            <h2 className={styles.sectionTitle}>ORDER SUMMARY</h2>
            <div className={styles.itemList}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.imageWrapper}>
                    <Image src={item.image} alt={item.name} fill sizes="60px" />
                  </div>
                  <div className={styles.itemInfo}>
                    <h3>{item.name}</h3>
                    <p>Qty: {item.quantity}</p>
                    {isMounted && discountEligibleProductIds.includes(item.id) && (
                      <p style={{ color: '#4ade80', fontSize: '10px', fontWeight: 'bold', margin: '4px 0 0 0' }}>✓ WHEEL DISCOUNT ELIGIBLE</p>
                    )}
                    <p className={styles.itemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {isMounted && discountedAmount > 0 && (
              <>
                <div className={styles.totalRow} style={{ fontSize: '14px', color: '#888', fontWeight: 'normal', borderTop: 'none', paddingBottom: '0' }}>
                  <span>SUBTOTAL</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className={styles.totalRow} style={{ fontSize: '14px', color: '#4ade80', fontWeight: 'normal', borderTop: 'none', paddingBottom: '8px' }}>
                  <span>WHEEL DISCOUNT</span>
                  <span>- Rs. {discountedAmount.toLocaleString()}</span>
                </div>
              </>
            )}
            
            <div className={styles.totalRow}>
              <span>TOTAL</span>
              <span>Rs. {finalTotal.toLocaleString()}</span>
            </div>
            
            <button 
              className={styles.placeOrderBtn} 
              onClick={handlePayment}
              disabled={isProcessing || items.length === 0}
            >
              {isProcessing ? "PROCESSING..." : "PROCEED TO PAYMENT"}
            </button>
          </div>
          
          <div className={styles.customerInfo}>
            <h2 className={styles.sectionTitle}>SHIPPING & BILLING</h2>
            <div className={styles.details}>
              <p><strong>Name:</strong> {session.user?.name}</p>
              <p><strong>Email:</strong> {session.user?.email}</p>
              
              <div className={styles.addressForm}>
                <input 
                  type="text" 
                  name="street" 
                  placeholder="Street Address" 
                  value={address.street} 
                  onChange={handleInputChange} 
                  className={styles.input}
                  required
                />
                <div className={styles.row}>
                  <input 
                    type="text" 
                    name="city" 
                    placeholder="City" 
                    value={address.city} 
                    onChange={handleInputChange} 
                    className={styles.input}
                    required
                  />
                  <input 
                    type="text" 
                    name="state" 
                    placeholder="State" 
                    value={address.state} 
                    onChange={handleInputChange} 
                    className={styles.input}
                    required
                  />
                </div>
                <div className={styles.row}>
                  <input 
                    type="text" 
                    name="pincode" 
                    placeholder="Pincode" 
                    value={address.pincode} 
                    onChange={handleInputChange} 
                    className={styles.input}
                    required
                  />
                  <input 
                    type="text" 
                    name="phone" 
                    placeholder="Phone Number" 
                    value={address.phone} 
                    onChange={handleInputChange} 
                    className={styles.input}
                    required
                  />
                </div>
              </div>

              <div className={styles.paymentSelection}>
                <h3 className={styles.subTitle}>PAYMENT METHOD</h3>
                <div className={styles.paymentOption}>
                  <input type="radio" checked readOnly />
                  <label>Razorpay (UPI, Card, NetBanking)</label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
