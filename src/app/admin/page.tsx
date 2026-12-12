"use client";

import styles from './admin.module.css';
import { useState, useEffect } from 'react';
import { useMembership } from '@/context/MembershipContext';

interface Order {
  id: string;
  customer: string;
  date: string;
  total: string;
  status: string;
}

function parseAmount(str: string) {
  const num = parseInt(str.replace(/[^0-9]/g, ''), 10);
  return isNaN(num) ? 0 : num;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const { memberCount, auraPoints } = useMembership();

  useEffect(() => {
    async function loadOrders() {
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error('Failed to load orders for dashboard:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrders();
  }, []);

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

  const paidOrders = orders.filter(o => o.status === 'PAID');
  const totalRevenue = paidOrders.reduce((sum, o) => sum + parseAmount(o.total), 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'PENDING').length;
  const recentOrders = orders.slice(0, 5);

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  const dailyRevenue = last7Days.map(day => {
    const dateStr = day.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    const dayOrders = orders.filter(o => o.date === dateStr && o.status === 'PAID');
    return dayOrders.reduce((sum, o) => sum + parseAmount(o.total), 0);
  });

  const maxRevenue = Math.max(...dailyRevenue, 1);
  const chartHeights = dailyRevenue.map(rev => Math.max(10, Math.round((rev / maxRevenue) * 95)));

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Dashboard Overview</h1>
      </header>

      {isLoading ? (
        <div className={styles.emptyState}>Loading dashboard data...</div>
      ) : (
        <>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Total Revenue</div>
              <div className={styles.statValue}>Rs. {totalRevenue.toLocaleString()}</div>
              <div className={styles.statTrend} style={{ color: '#4caf50' }}>Real-time database stats</div>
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
              <div className={styles.statValue}>{pendingOrdersCount}</div>
              <div className={styles.statTrend} style={{ color: pendingOrdersCount > 0 ? '#f44336' : '#4caf50' }}>
                {pendingOrdersCount > 0 ? 'Requires attention' : 'All caught up!'}
              </div>
            </div>
          </div>

          <section className={styles.chartSection}>
            <div className={styles.chartHeader}>
              <h2 className={styles.sectionTitle}>Revenue Trend</h2>
              <div className={styles.chartPeriod}>Last 7 Days</div>
            </div>
            <div className={styles.mockChart}>
              {chartHeights.map((height, i) => {
                const dayLabel = last7Days[i].toLocaleDateString('en-US', { weekday: 'narrow' });
                const fullDayName = last7Days[i].toLocaleDateString('en-US', { weekday: 'short' });
                const dayRev = dailyRevenue[i];
                return (
                  <div key={i} className={styles.chartBarWrapper} title={`${fullDayName}: Rs. ${dayRev.toLocaleString()}`}>
                    <div className={styles.chartBar} style={{ height: `${height}%` }}></div>
                    <span className={styles.chartDay}>{dayLabel}</span>
                  </div>
                );
              })}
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
                {recentOrders.map((order) => (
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
            {recentOrders.length === 0 && (
              <div className={styles.emptyState}>No recent orders.</div>
            )}
          </section>
        </>
      )}
    </>
  );
}
