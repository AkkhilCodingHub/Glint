"use client";

import styles from '../admin.module.css';
import { products } from '@/data/products';
import Image from 'next/image';

export default function AdminProducts() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Product Management</h1>
        <button className={styles.actionBtn}>Add New Product</button>
      </header>

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input type="text" placeholder="Search products..." className={styles.searchBar} />
          <select className={styles.filterSelect}>
            <option>All Categories</option>
            <option>Jewelry</option>
            <option>Watches</option>
            <option>Perfumes</option>
            <option>Apparel</option>
          </select>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className={styles.thumbnailWrapper}>
                    <Image src={product.image} alt={product.name} width={40} height={50} className={styles.thumbnail} />
                  </div>
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>Rs. {product.price.toLocaleString()}</td>
                <td>{Math.floor(Math.random() * 50) + 10}</td>
                <td>
                  <div className={styles.actionGroup}>
                    <button className={styles.editBtn}>Edit</button>
                    <button className={styles.deleteBtn}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
