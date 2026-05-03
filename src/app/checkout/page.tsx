"use client";

import { useSession, signIn } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import styles from "./checkout.module.css";
import Image from "next/image";
import { generateInvoicePDF } from "@/lib/generateInvoice";
import { useState } from "react";

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { items, subtotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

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

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    const orderData = {
      id: `GLINT-${Math.floor(Math.random() * 1000000)}`,
      customer: session.user?.name || "Valued Customer",
      date: new Date().toLocaleDateString(),
      items: items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total: `Rs. ${subtotal.toLocaleString()}`
    };

    try {
      // 1. Generate Invoice PDF
      const pdfBuffer = generateInvoicePDF(orderData);
      
      // 2. Trigger Download
      const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice-${orderData.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      
      // 3. Clear Cart
      clearCart();
      
      alert("Order placed successfully! Your invoice has been downloaded.");
      window.location.href = "/";
    } catch (error) {
      console.error("Error processing order:", error);
      alert("Failed to process order. Please try again.");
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
                    <p className={styles.itemPrice}>Rs. {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className={styles.totalRow}>
              <span>TOTAL</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            
            <button 
              className={styles.placeOrderBtn} 
              onClick={handlePlaceOrder}
              disabled={isProcessing || items.length === 0}
            >
              {isProcessing ? "PROCESSING..." : "PLACE ORDER & DOWNLOAD INVOICE"}
            </button>
          </div>
          
          <div className={styles.customerInfo}>
            <h2 className={styles.sectionTitle}>BILLING DETAILS</h2>
            <div className={styles.details}>
              <p><strong>Name:</strong> {session.user?.name}</p>
              <p><strong>Email:</strong> {session.user?.email}</p>
              <p className={styles.note}>Shipping address will be collected in the next step (Mock).</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
