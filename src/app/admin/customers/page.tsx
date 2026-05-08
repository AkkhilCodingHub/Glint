"use client";

import styles from '../admin.module.css';

const mockCustomers = [
  { id: 'CUST-001', name: 'Alex Johnson', email: 'alex@example.com', orders: 12, spent: 'Rs. 45,900' },
  { id: 'CUST-002', name: 'Sarah Williams', email: 'sarah@example.com', orders: 5, spent: 'Rs. 29,900' },
  { id: 'CUST-003', name: 'Michael Chen', email: 'mchen@example.com', orders: 8, spent: 'Rs. 18,900' },
  { id: 'CUST-004', name: 'Emma Davis', email: 'emma@example.com', orders: 3, spent: 'Rs. 12,000' },
  { id: 'CUST-005', name: 'John Smith', email: 'jsmith@example.com', orders: 1, spent: 'Rs. 4,999' },
];

export default function AdminCustomers() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Customer Management</h1>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input type="text" placeholder="Search customers..." className={styles.searchBar} />
          <button className={styles.actionBtn}>Export Segment</button>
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
            {mockCustomers.map((customer) => (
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
      </section>
    </>
  );
}
