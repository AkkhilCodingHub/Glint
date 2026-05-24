"use client";

import styles from './admin.module.css';
import { useState } from 'react';
import { useMembership } from '@/context/MembershipContext';

const mockOrders = [
  { id: 'ORD-2026-001', customer: 'Alex Johnson', date: 'May 03, 2026', total: 'Rs. 14,900', status: 'PAID' },
  { id: 'ORD-2026-002', customer: 'Sarah Williams', date: 'May 03, 2026', total: 'Rs. 29,900', status: 'PENDING' },
  { id: 'ORD-2026-003', customer: 'Michael Chen', date: 'May 02, 2026', total: 'Rs. 8,900', status: 'PAID' },
  { id: 'ORD-2026-004', customer: 'Emma Davis', date: 'May 01, 2026', total: 'Rs. 45,000', status: 'PAID' },
];

export default function AdminDashboard() {
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const { memberCount, auraPoints } = useMembership();

  const handleGenerateInvoice = async (orderId: string) => {
    setIsGenerating(orderId);
    
    try {
      const response = await fetch('/api/invoice/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orderId }),
      });
      
      if (!response.ok) throw new Error('Failed to generate invoice');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Invoice-${orderId}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
    } catch (error) {
      console.error('Error downloading invoice:', error);
      alert('Failed to generate invoice. Check console for details.');
    } finally {
      setIsGenerating(null);
    }
  };

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard Overview</h1>
      </header>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total Revenue</div>
          <div className={styles.statValue}>Rs. 1,45,000</div>
          <div className={styles.statTrend} style={{ color: '#4caf50' }}>+12.5% this month</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Club Members</div>
          <div className={styles.statValue}>{memberCount}</div>
          <div className={styles.statTrend} style={{ color: '#4caf50' }}>{auraPoints.toLocaleString()} AURA Distributed</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Razorpay Status</div>
          <div className={styles.statValue} style={{ color: '#4caf50', fontSize: '18px' }}>● LIVE</div>
          <div className={styles.statTrend}>Key: rzp_live_...</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Pending Orders</div>
          <div className={styles.statValue}>2</div>
          <div className={styles.statTrend} style={{ color: '#f44336' }}>Requires attention</div>
        </div>
      </div>

      <section className={styles.chartSection}>
        <div className={styles.chartHeader}>
          <h2 className={styles.sectionTitle}>Revenue Trend</h2>
          <div className={styles.chartPeriod}>Last 7 Days</div>
        </div>
        <div className={styles.mockChart}>
          {[40, 70, 45, 90, 65, 80, 95].map((height, i) => (
            <div key={i} className={styles.chartBarWrapper}>
              <div className={styles.chartBar} style={{ height: `${height}%` }}></div>
              <span className={styles.chartDay}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.tableSection}>
        <h2 className={styles.sectionTitle}>Recent Orders</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.total}</td>
                <td>
                  <span className={`${styles.status} ${order.status === 'PAID' ? styles.statusPaid : styles.statusPending}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <button 
                    className={styles.actionBtn}
                    onClick={() => handleGenerateInvoice(order.id)}
                    disabled={isGenerating === order.id}
                  >
                    {isGenerating === order.id ? 'Generating...' : 'Download Invoice'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
