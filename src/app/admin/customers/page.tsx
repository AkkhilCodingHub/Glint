"use client";

import styles from '../admin.module.css';
import { useState, useEffect } from 'react';

interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  spent: string;
}

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadCustomers() {
      try {
        const res = await fetch('/api/customers');
        if (res.ok) {
          const data = await res.json();
          setCustomers(data);
        }
      } catch (err) {
        console.error('Failed to fetch customers:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadCustomers();
  }, []);

  const handleExport = () => {
    const headers = ['Customer ID', 'Name', 'Email', 'Total Orders', 'Total Spent'];
    const rows = filteredCustomers.map(c => [
      c.id, c.name, c.email, c.orders, c.spent
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `glint-customers-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredCustomers = customers.filter(c => 
    (c.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (c.email || '').toLowerCase().includes(searchQuery.toLowerCase())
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
          <button className={styles.actionBtn} onClick={handleExport} disabled={filteredCustomers.length === 0}>Export Segment</button>
        </div>

        {isLoading ? (
          <div className={styles.emptyState}>Loading customers...</div>
        ) : (
          <>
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
          </>
        )}
      </section>
    </>
  );
}
