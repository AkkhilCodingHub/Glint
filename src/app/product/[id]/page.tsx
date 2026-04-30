import { products } from '@/data/products';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import styles from './product.module.css';
import ProductCard from '@/components/ProductCard';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find(p => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className={styles.productPage}>
      <div className="container">
        <div className={styles.layout}>
          {/* Left: Image */}
          <div className={styles.imageGallery}>
            <div className={styles.mainImage}>
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                className={styles.image}
                priority
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className={styles.details}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.price}>₹{product.price.toLocaleString()}</p>
            <p className={styles.description}>{product.description}</p>

            <div className={styles.actions}>
              <div className={styles.selectors}>
                <label>Quantity</label>
                <select className={styles.select}>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                </select>
              </div>
              <button className="gold-button" style={{ width: '100%' }}>Add to Cart</button>
            </div>

            <div className={styles.tabs}>
              <div className={styles.tabContent}>
                <h3>Details</h3>
                <ul className={styles.detailsList}>
                  {product.details?.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.tabContent}>
                <h3>Shipping</h3>
                <p>Free standard shipping on orders above ₹999. Estimated delivery: 3-5 business days.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>You May Also Like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map(p => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
