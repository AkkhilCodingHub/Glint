"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useSession } from 'next-auth/react';
import { generateInvoicePDF } from '@/lib/generateInvoice';
import Link from 'next/link';
import styles from '../checkout.module.css';

function SuccessContent() {
  const searchParams = useSearchParams();
  const { clearCart, items, subtotal, finalTotal, discountedAmount } = useCart();
  const { data: session } = useSession();
  const [downloaded, setDownloaded] = useState(false);

  const orderId = searchParams.get('orderId');
  const paymentId = searchParams.get('paymentId');

  useEffect(() => {
    const storedLastItems = localStorage.getItem('glint_last_order_items');
    const parsedLastItems = storedLastItems ? JSON.parse(storedLastItems) : [];
    const activeItems = items.length > 0 ? items : parsedLastItems;

    if (orderId && activeItems.length > 0 && !downloaded) {
      const triggerDownload = async () => {
        const storedTotal = localStorage.getItem('glint_last_order_total');
        const snapshotTotal = finalTotal > 0 ? finalTotal : (storedTotal ? Number(storedTotal) : subtotal);
        const storedAddress = localStorage.getItem('glint_order_address');
        const parsedAddress = storedAddress ? JSON.parse(storedAddress) : null;

        const orderData = {
          id: orderId,
          customer: session?.user?.name || "Valued Customer",
          address: parsedAddress ? `${parsedAddress.street}, ${parsedAddress.city}, ${parsedAddress.state} - ${parsedAddress.pincode}` : "Not Provided",
          phone: parsedAddress?.phone || "Not Provided",
          date: new Date().toLocaleDateString(),
          items: activeItems.map((item: { name: string; quantity: number; price: number }) => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          total: `Rs. ${snapshotTotal.toLocaleString()}${discountedAmount > 0 ? ` (after Rs. ${discountedAmount.toLocaleString()} wheel discount)` : ''}`
        };

        try {
          const pdfBuffer = await generateInvoicePDF(orderData);
          const blob = new Blob([pdfBuffer], { type: 'application/pdf' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Invoice-${orderId}.pdf`;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          
          fetch('/api/notify/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId,
              customerName: session?.user?.name || "Valued Customer",
              customerEmail: session?.user?.email || "N/A",
              address: parsedAddress ? `${parsedAddress.street}, ${parsedAddress.city}, ${parsedAddress.state} - ${parsedAddress.pincode}` : "Not Provided",
              phone: parsedAddress?.phone || "Not Provided",
              total: `Rs. ${snapshotTotal.toLocaleString()}`
            })
          });

          setDownloaded(true);
          clearCart();
        } catch (error) {
          console.error("Invoice Error:", error);
        }
      };

      const timer = setTimeout(triggerDownload, 1500);
      return () => clearTimeout(timer);
    }
  }, [orderId, items, subtotal, finalTotal, discountedAmount, session, downloaded, clearCart]);

  return (
    <div className={styles.successPage}>
      <div className="container">
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h1>ORDER SUCCESSFUL</h1>
          <p className={styles.orderId}>Order ID: {orderId}</p>
          <p className={styles.paymentId}>Payment ID: {paymentId}</p>
          <div className={styles.successNote}>
            <p>Thank you for shopping with GLINT.</p>
            <p>Your invoice is being generated and will download automatically.</p>
          </div>
          <div className={styles.successActions}>
            <Link href="/" className={styles.continueBtn}>CONTINUE SHOPPING</Link>
            <Link href="/admin" className={styles.adminLink}>VIEW ORDERS</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
