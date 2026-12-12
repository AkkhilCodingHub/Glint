"use client";

import styles from '../admin.module.css';
import { useState, useEffect } from 'react';

interface Order {
  id: string;
  customer: string;
  address: string;
  date: string;
  method: string;
  total: string;
  status: string;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadOrders();
  }, []);

  const handleExport = () => {
    const headers = ['Order ID', 'Customer', 'Address', 'Date', 'Payment Method', 'Total', 'Status'];
    const rows = filteredOrders.map(o => [
      o.id, o.customer, o.address, o.date, o.method, o.total, o.status
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `glint-orders-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = (order.id || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (order.customer || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || (order.status || '').toUpperCase() === statusFilter.toUpperCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Order Management</h1>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input 
            type="text" 
            placeholder="Search orders (ID or Name)..." 
            className={styles.searchBar} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <select 
              className={styles.filterSelect}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All Status</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>
            <button className={styles.actionBtn} onClick={handleExport} disabled={filteredOrders.length === 0}>Export CSV</button>
          </div>
        </div>

        {isLoading ? (
          <div className={styles.emptyState}>Loading orders...</div>
        ) : (
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Shipping Address</th>
                  <th>Date</th>
                  <th>Payment Method</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={order.address}>
                      {order.address}
                    </td>
                    <td>{order.date}</td>
                    <td>{order.method}</td>
                    <td>{order.total}</td>
                    <td>
                      <span className={`${styles.status} ${
                        order.status === 'PAID' ? styles.statusPaid : 
                        order.status === 'PENDING' ? styles.statusPending : 
                        styles.statusCancelled
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button className={styles.editBtn}>View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredOrders.length === 0 && (
              <div className={styles.emptyState}>No orders found matching your criteria.</div>
            )}
          </>
        )}
      </section>
    </>
  );
}
