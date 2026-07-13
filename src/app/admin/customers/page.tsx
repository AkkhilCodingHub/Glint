"use client";

import styles from '../admin.module.css';

const mockCustomers = [
  { id: 'CUST-001', name: 'Alex Johnson', email: 'alex@example.com', orders: 12, spent: 'Rs. 45,900' },
  { id: 'CUST-002', name: 'Sarah Williams', email: 'sarah@example.com', orders: 5, spent: 'Rs. 29,900' },
  { id: 'CUST-003', name: 'Michael Chen', email: 'mchen@example.com', orders: 8, spent: 'Rs. 18,900' },
  { id: 'CUST-004', name: 'Emma Davis', email: 'emma@example.com', orders: 3, spent: 'Rs. 12,000' },
  { id: 'CUST-005', name: 'John Smith', email: 'jsmith@example.com', orders: 1, spent: 'Rs. 4,999' },
];

import { useState } from 'react';

function exportToCSV(data: typeof mockCustomers, filename: string) {
  const headers = ['Customer ID', 'Name', 'Email', 'Total Orders', 'Total Spent'];
  const rows = data.map(c => [
    c.id, c.name, c.email, c.orders, c.spent
  ]);
  const csv = [headers, ...rows]
    .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminCustomers() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = mockCustomers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Customer Management</h1>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input 
            type="text" 
            placeholder="Search customers (Name or Email)..." 
            className={styles.searchBar} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className={styles.actionBtn} onClick={() => exportToCSV(filteredCustomers, 'glint-customers.csv')}>Export Segment</button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Total Orders</th>
              <th>Total Spent</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.orders}</td>
                <td>{customer.spent}</td>
                <td>
                  <button className={styles.editBtn}>View Profile</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCustomers.length === 0 && (
          <div className={styles.emptyState}>No customers found matching your search.</div>
        )}
      </section>
    </>
  );
}
