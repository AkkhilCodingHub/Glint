"use client";

import styles from '../admin.module.css';
import { useState } from 'react';

const mockAllOrders = [
  { id: 'ORD-2026-001', customer: 'Alex Johnson', address: '123 Luxury St, Mumbai, Maharashtra - 400001', date: 'May 03, 2026', total: 'Rs. 14,900', status: 'PAID', method: 'Razorpay' },
  { id: 'ORD-2026-002', customer: 'Sarah Williams', address: '45 Fashion Ave, Delhi - 110001', date: 'May 03, 2026', total: 'Rs. 29,900', status: 'PENDING', method: 'Razorpay' },
  { id: 'ORD-2026-003', customer: 'Michael Chen', address: '88 Cyber Park, Bangalore, Karnataka - 560001', date: 'May 02, 2026', total: 'Rs. 8,900', status: 'PAID', method: 'Razorpay' },
  { id: 'ORD-2026-004', customer: 'Emma Davis', address: '12 Emerald Rd, Jaipur, Rajasthan - 302001', date: 'May 01, 2026', total: 'Rs. 45,000', status: 'PAID', method: 'Razorpay' },
  { id: 'ORD-2026-005', customer: 'John Smith', address: '77 Royal Enclave, Pune, Maharashtra - 411001', date: 'April 30, 2026', total: 'Rs. 12,500', status: 'CANCELLED', method: 'Razorpay' },
];

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');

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

  const filteredOrders = mockAllOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All Status' || order.status === statusFilter.toUpperCase();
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
            <button className={styles.actionBtn} onClick={handleExport}>Export CSV</button>
          </div>
        </div>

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
      </section>
    </>
  );
}
