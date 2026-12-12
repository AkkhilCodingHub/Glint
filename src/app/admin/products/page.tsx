"use client";

import { useState } from 'react';
import styles from '../admin.module.css';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useProducts } from '@/context/ProductContext';

const AVAILABLE_CATEGORIES = [
  'Jewelry',
  'Watches',
  'Perfumes',
  'Apparel',
  'Shoes',
  'Shirts',
  'Best Selling',
  'Complete Outfits'
];

export default function AdminProducts() {
  const { products, addProduct, removeProduct, updateProductCategory } = useProducts();
  const [activeTab, setActiveTab] = useState<'list' | 'board'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeDropCol, setActiveDropCol] = useState<string | null>(null);
  
  const { discountEligibleProductIds, toggleProductDiscountEligibility, isMounted } = useCart();
  
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Jewelry',
    price: '',
    image: '/api/media?type=asset&key=hero_image'
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      removeProduct(id);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      image: newProduct.image,
      description: `Newly added ${newProduct.category} product via admin.`,
      details: ['Premium Quality', 'Designed for Glint']
    });
    setIsModalOpen(false);
    setNewProduct({ name: '', category: 'Jewelry', price: '', image: '/api/media?type=asset&key=hero_image' });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All Categories' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetCategory: string) => {
    e.preventDefault();
    const productId = e.dataTransfer.getData('text/plain');
    if (productId) {
      updateProductCategory(productId, targetCategory);
    }
    setActiveDropCol(null);
  };

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>Product Management</h1>
        <button className={styles.actionBtn} onClick={() => setIsModalOpen(true)}>Add New Product</button>
      </header>

      {}
      <div className={styles.tabHeader}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'list' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('list')}
        >
          📦 Product Table
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'board' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('board')}
        >
          🔀 Category Board (Drag & Drop)
        </button>
      </div>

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
                  {AVAILABLE_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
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
              <div className={styles.formGroup}>
                <label>Product Image</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ border: 'none', padding: '6px 0', background: 'transparent' }}
                />
                {newProduct.image && (
                  <div style={{ 
                    marginTop: '10px', 
                    position: 'relative', 
                    width: '60px', 
                    height: '75px', 
                    borderRadius: '4px', 
                    overflow: 'hidden', 
                    border: '1px solid #222',
                    backgroundColor: '#111'
                  }}>
                    <Image src={newProduct.image} alt="Preview" fill style={{ objectFit: 'cover' }} />
                  </div>
                )}
              </div>
              <button type="submit" className={styles.submitBtn}>Save Product</button>
            </form>
          </div>
        </div>
      )}

      {activeTab === 'list' ? (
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
              {AVAILABLE_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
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
      ) : (
        <section className={styles.boardContainer}>
          {AVAILABLE_CATEGORIES.map((cat) => {
            const catProducts = products.filter(p => p.category === cat);
            return (
              <div 
                key={cat}
                className={`${styles.boardColumn} ${activeDropCol === cat ? styles.boardColumnActive : ''}`}
                onDragOver={handleDragOver}
                onDragEnter={() => setActiveDropCol(cat)}
                onDragLeave={() => setActiveDropCol(null)}
                onDrop={(e) => handleDrop(e, cat)}
              >
                <div className={styles.columnHeader}>
                  <span>{cat}</span>
                  <span className={styles.columnCount}>{catProducts.length}</span>
                </div>
                <div className={styles.productListContainer}>
                  {catProducts.map(product => (
                    <div 
                      key={product.id}
                      className={styles.dragCard}
                      draggable
                      onDragStart={(e) => handleDragStart(e, product.id)}
                    >
                      <div className={styles.dragCardImage}>
                        <Image src={product.image} alt={product.name} fill sizes="32px" className={styles.thumbnail} />
                      </div>
                      <div className={styles.dragCardDetails}>
                        <div className={styles.dragCardName} title={product.name}>
                          {product.name}
                        </div>
                        <div className={styles.dragCardPrice}>
                          Rs. {product.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {catProducts.length === 0 && (
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #222', borderRadius: '4px', padding: '20px', color: '#555', fontSize: '11px', textAlign: 'center' }}>
                      Drag items here
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </>
  );
}
