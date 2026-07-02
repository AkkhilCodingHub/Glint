"use client";

import { useState } from 'react';
import styles from '../admin.module.css';
import { products as initialProducts } from '@/data/products';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function AdminProducts() {
  const [productList, setProductList] = useState(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { discountEligibleProductIds, toggleProductDiscountEligibility, isMounted } = useCart();
  
  // New Product Form State
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Jewelry',
    price: '',
    image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg' // Default image
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProductList(productList.filter(p => p.id !== id));
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const productToAdd = {
      id: Date.now().toString(),
      name: newProduct.name,
      category: newProduct.category as 'Jewelry' | 'Perfumes' | 'Watches' | 'Apparel',
      price: Number(newProduct.price),
      image: newProduct.image,
      description: 'Newly added product via admin.'
    };
    setProductList([productToAdd, ...productList]);
    setIsModalOpen(false);
    setNewProduct({ name: '', category: 'Jewelry', price: '', image: '/catalog/WhatsApp Image 2026-04-29 at 10.46.35 PM.jpeg' });
  };

  const filteredProducts = productList.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All Categories' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Product Management</h1>
        <button className={styles.actionBtn} onClick={() => setIsModalOpen(true)}>Add New Product</button>
      </header>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2>Add New Product</h2>
              <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form className={styles.modalForm} onSubmit={handleAddProduct}>
              <div className={styles.formGroup}>
                <label>Product Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Diamond Pendant" 
                  value={newProduct.name} 
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label>Category</label>
                <select 
                  value={newProduct.category} 
                  onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                >
                  <option>Jewelry</option>
                  <option>Watches</option>
                  <option>Perfumes</option>
                  <option>Apparel</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Price (Rs.)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 5000" 
                  value={newProduct.price} 
                  onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                  required 
                />
              </div>
              <button type="submit" className={styles.submitBtn}>Save Product</button>
            </form>
          </div>
        </div>
      )}

      <section className={styles.tableSection}>
        <div className={styles.tableControls}>
          <input 
            type="text" 
            placeholder="Search products..." 
            className={styles.searchBar} 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select 
            className={styles.filterSelect}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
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
              <th>Wheel Discount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => {
              // Stable stock calculation based on product ID hash
              const stableStock = ((Number(product.id) || 7) * 9 + 11) % 45 + 10;
              return (
                <tr key={product.id}>
                  <td>
                    <div className={styles.thumbnailWrapper}>
                      <Image src={product.image} alt={product.name} width={40} height={50} className={styles.thumbnail} />
                    </div>
                  </td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>Rs. {product.price.toLocaleString()}</td>
                  <td>{stableStock}</td>
                  <td>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <input 
                        type="checkbox" 
                        checked={isMounted && discountEligibleProductIds.includes(product.id)}
                        onChange={() => toggleProductDiscountEligibility(product.id)}
                        style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                      />
                    </div>
                  </td>
                  <td>
                    <div className={styles.actionGroup}>
                      <button className={styles.editBtn}>Edit</button>
                      <button className={styles.deleteBtn} onClick={() => handleDelete(product.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {filteredProducts.length === 0 && (
          <div className={styles.emptyState}>No products found matching your criteria.</div>
        )}
      </section>
    </>
  );
}
